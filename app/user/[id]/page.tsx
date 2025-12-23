import { notFound } from "next/navigation";

async function FetchUser(id: string) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const user = await response.json();
    return user;
}


export default async function SingleUser({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const user = await FetchUser(id);  

    if (!Object.keys(user).length) {
       return notFound();
    }


    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">User Detail</h1>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> {user.website}</p>
        </div>
    );
}