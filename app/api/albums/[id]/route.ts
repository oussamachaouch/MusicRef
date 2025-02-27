import { albums } from "@/app/api/db";

export async function PUT(
    request: Request,
    constext: {params: {id: string}},
){
    const id = +constext.params.id;
    const album = await request.json();

    const index = albums.findIndex((a) => a.id === id);
    albums[index] = album;
    return Response.json(albums);
}

export async function DELETE(
    request: Request,
    context: { params: {id: string}},
){
    const id = +context.params.id;

    const index = albums.findIndex((a) => a.id === id);
    albums.splice(index,1);
    return Response.json(albums);
}

export async function GET(
    request: Request,
    context: { params: {id: string}},
){
    const { id } = await context.params;
    const convertedId = +id;

    const index = albums.findIndex((p) => p.id === convertedId);
    return Response.json(albums[index]);
}