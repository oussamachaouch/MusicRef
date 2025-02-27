import { albums } from "@/app/api/db";

export async function GET(){
    return Response.json(albums);
}

export async function POST(request: Request){
    const album = await request.json();
    albums.push(album);

    return Response.json({status: 200});
}