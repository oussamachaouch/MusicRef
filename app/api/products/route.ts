import { products } from "@/app/api/db";

export async function GET(){
    return Response.json(products);
}

export async function POST(request: Request){
    const product = await request.json();
    products.push(product);

    return Response.json({status: 200});
}