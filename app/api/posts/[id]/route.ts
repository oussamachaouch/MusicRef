import { posts } from "@/app/api/db";

export async function PUT(
    request: Request,
    constext: {params: {id: string}},
){
    const id = +constext.params.id;
    const post = await request.json();

    const index = posts.findIndex((p) => p.id === id);
    posts[index] = post;
    return Response.json(posts);
}

export async function DELETE(
    request: Request,
    context: { params: {id: string}},
){
    const id = +context.params.id;

    const index = posts.findIndex((p) => p.id === id);
    posts.splice(index,1);
    return Response.json(posts);
}

export async function GET(
    request: Request,
    context: { params: {id: string}},
){
    const id = +context.params.id;

    const index = posts.findIndex((p) => p.id === id);
    return Response.json(posts[index]);
}