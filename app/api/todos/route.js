let todos = [];

export function GET() {
    return Response.json(todos);
}

export async function POST(req) {
    const body = await req.json();
    const newTodo = {
        id: Date.now(),
        text: body.text,
    };
    todos.push(newTodo);
    return Response.json(newTodo);
}

export async function DELETE(req) {
    const { id } = await req.json();
    todos = todos.filter(item => item.id !== id);
    return Response.json({ message: 'Todo deleted' });
}