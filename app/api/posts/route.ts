import { posts } from "@/app/api/db";

export async function GET(){
    return Response.json(posts);
}

export async function POST(request: Request){
    const post = await request.json();
    posts.push(post);

    return Response.json({status: 200});
}