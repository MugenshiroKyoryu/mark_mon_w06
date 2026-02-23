import { query } from "@/lib/db";


export async function GET() {
    const products  = await query({
        query: "SELECT * FROM products",
        values: [],
    });


    let data = JSON.stringify(products);
    return new Response(data, {
        status: 200,
    });
}


export async function POST(request) {


    const { product_name, price } = await request.json();
    const updateProducts = await query({
        query: "INSERT INTO products (product_name, price) VALUES (?, ?)",
        values: [product_name, price],

    });
    const result = updateProducts.affectedRows;
    let message = "";
    if (result) {
        message = "success";
    } else {
        message = "error";
    }
    const product = {
        product_name: product_name,
        price: price,
    };
    return new Response(JSON.stringify({
        message: message,
        status: 200,
        product: product
    }));
}