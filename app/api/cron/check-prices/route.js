import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { sendPriceDropAlert } from "@/lib/email";

export async function GET() {
    return NextResponse.json({
        message : "Price check endpoint is working. Use POST to triggger.",
    });
}
export async function POST() {
    try {
        const authHeader = requestAnimationFrame.headers.get("authorization");
        const cronSecret = process.env.CRON_SECRET;

        if(!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
            return NextResponse.json({error:"Unauthorized"},{status:401});
        }
        //Use service role to bypass RLS
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL,
            process.env.SUPABASE_SERVICE_ROLE_KEY
        );

        const {data: products,error:productsError} = await supabase.from("products").select("*");
        if(productsError) throw productsError;
        
        console.log(`Found ${products.length} products to check`);

        const results = {
            total : products.length,
            updated : 0,
            failed: 0,
            priceChanges:0,
            alersSent:0,
        };

        for(const product of products) {
            try {
                const productData = await scrapeProduct(product.url);
                
                if(!productData.currentPrice) {
                    results.failed++;
                    continue;
                }
                const newPrice = parseFloat(productData.currentPrice);
                const oldPrice = parseFloat(product.current_price);

                await supabase.from("products").update({
                    current_price:newPrice,
                    currency: productData.currencyCode || product.currency,
                    name : productData.productName || product.name,
                    image_url : productData.productImageUrl || product.image_url,
                    updated_at: new Date().toISOString(),
                })
                .eq("id",product.id);
                if(oldPrice != newPrice) {
                    await supabase.from("price_history").insert({
                        product_id: product.id,
                        price: newPrice,
                        currency: productData.currencyCode || product.currency,
                    });
                    results.priceChanges++;
                    if(newPrice < oldPrice) {
                        //Alert

                        const {
                            data : { user},
                        } = await supabase.auth.admin.getUserById(product.user_id);

                        if(user ?.email) {
                            //send email
                            const emailResult = await sendPriceDropAlert(
                                user.email,
                                product,
                                oldPrice,
                                newPrice
                            );
                        }

                        if(emailResult.success) {
                            results.alersSent++;
                        }
                    }
                }
                results.updated++;
            } catch(error) {
                console.error(`Error processing product ${product.id}:`, error)
                results.failed++;
            }
        }
        return NextResponse.json({
            success: true,
            message:"Price check completed",
            results,
        });
    } catch(error) {
        console.error("Cron job error:",error);
        return NextResponse.json({error: error.message},{status:500});
    }
}
//curl -X POST https://dealtrackerr.vercel.app//api/cron/check-prices -H "Authorization: Bearer f772d3ef9e2db309d921a90b5fa9b501ac9eb65f05d432edca080e9bea4e39ed"