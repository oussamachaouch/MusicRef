import { posts } from "@/app/api/db";

export async function PUT(
    request: Request,
    context: { params: Promise<{ id: string }> },
){
    const resolvedParams = await context.params;
    const { id } = resolvedParams;
    const convertedId = +id;
    const post = await request.json();

    const index = posts.findIndex((p) => p.id === convertedId);
    posts[index] = post;
    return Response.json(posts);
}

export async function DELETE(
    request: Request,
    context: { params: Promise<{ id: string }> },
){
    const resolvedParams = await context.params;
    const { id } = resolvedParams;
    const convertedId = +id;

    const index = posts.findIndex((p) => p.id === convertedId);
    posts.splice(index,1);
    return Response.json(posts);
}

export async function GET(
    request: Request,
    context: { params: Promise<{ id: string }> },
){
    const { id } = await context.params;
    const convertedId = +id;

    const index = posts.findIndex((p) => p.id === convertedId);
    return Response.json(posts[index]);
}