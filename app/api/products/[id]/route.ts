import { products } from "@/app/api/db";

export async function PUT(
    request: Request,
    constext: {params: {id: string}},
){
    const id = +constext.params.id;
    const product = await request.json();

    const index = products.findIndex((a) => a.id === id);
    products[index] = product;
    return Response.json(products);
}

export async function DELETE(
    request: Request,
    context: { params: {id: string}},
){
    const id = +context.params.id;

    const index = products.findIndex((a) => a.id === id);
    products.splice(index,1);
    return Response.json(products);
}

export async function GET(
    request: Request,
    context: { params: {id: string}},
){
    const { id } = await context.params;
    const convertedId = +id;
    const index = products.findIndex((p) => p.id === convertedId);
    return Response.json(products[index]);
}