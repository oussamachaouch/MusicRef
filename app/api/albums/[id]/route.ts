import { albums } from "@/app/api/db";

export async function PUT(
    request: Request,
    context: { params: Promise<{ id: string }> },
){
    const resolvedParams = await context.params;
    const { id } = resolvedParams;
    const convertedId = +id;
    const album = await request.json();

    const index = albums.findIndex((a) => a.id === convertedId);
    albums[index] = album;
    return Response.json(albums);
}

export async function DELETE(
    request: Request,
    context: { params: Promise<{ id: string }> },
){
    const resolvedParams = await context.params;
    const { id } = resolvedParams;
    const convertedId = +id;

    const index = albums.findIndex((a) => a.id === convertedId);
    albums.splice(index,1);
    return Response.json(albums);
}

export async function GET(
    request: Request,
    context: { params: Promise<{ id: string }> },
){
    const { id } = await context.params;
    const convertedId = +id;

    const index = albums.findIndex((p) => p.id === convertedId);
    return Response.json(albums[index]);
}