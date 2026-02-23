import { query } from "@/lib/db";

export async function GET(request, { params }) {
    const { id } = await params;

    const products = await query({
        query: "SELECT * FROM products WHERE id = ?",
        values: [id],
    });

    let data = JSON.stringify(products);
    return new Response(data, {
        status: 200,
    });
}

export async function PUT(request, { params }) {
    const { id } = await params;
    const { product_name, price } = await request.json();

    const updateProducts = await query({
        query: "UPDATE products SET product_name = ?, price = ? WHERE id = ?",
        values: [product_name, price, id],
    });

    const result = updateProducts.affectedRows;
    let message = result ? "success" : "error";

    const product = {
        id: id,
        product_name: product_name,
        price: price,
    };

    return new Response(JSON.stringify({
        message: message,
        status: 200,
        product: product,
    }), { headers: { 'Content-Type': 'application/json' } });
}

export async function DELETE(request, { params }) {
    const { id } = await params;

    const deleteProduct = await query({
        query: "DELETE FROM products WHERE id = ?",
        values: [id],
    });

    const result = deleteProduct.affectedRows;
    let message = result ? "success" : "error";

    const product = {
        id: id,
    };

    return new Response(JSON.stringify({
        message: message,
        status: 200,
        product: product,
    }), { headers: { 'Content-Type': 'application/json' } });
}
