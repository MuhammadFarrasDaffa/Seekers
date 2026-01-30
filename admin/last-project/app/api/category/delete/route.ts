import CategoryModel from "@/db/models/CategoryModels";
import { NextResponse } from "next/server";

export async function DELETE(request: Request) {
    try {
        const formData = await request.formData();
        const id = formData.get("id") as string;
        if (!id) {
            return NextResponse.json(
                { message: "Category ID is required for deletion." },
                { status: 400 }
            );
        }
        await CategoryModel.deleteCategory(id);
        return NextResponse.json(
            { message: `Category with ID '${id}' deleted successfully!` },
            { status: 200 }
        );
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json(
            { message: message },
            { status: 400 }
        );
    }
}