import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "public/data/menu.json");

//add new Item
export async  function POST(req:Request) {
     try{
          const newItem=await req.json();
          const file=await fs.readFile(filePath, "utf-8");
          const menu =JSON.parse(file);

//           const nextId =
//   menu.length > 0
//     ? Math.max(...menu.map((item: { id: number }) => item.id)) + 1
//     : 1;

// newItem.id = nextId;

          newItem.id = Date.now();

           menu.push(newItem);

           await fs.writeFile(filePath, JSON.stringify(menu, null, 2));

           return NextResponse.json({
      success: true,
      message: "Menu item added successfully",
    });

     }catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}

//update item
export async function PUT(req: Request) {
  try {
    const updatedItem = await req.json();

    const file = await fs.readFile(filePath, "utf-8");
    const menu = JSON.parse(file);

    const index = menu.findIndex(
      (item: { id: number }) => item.id === updatedItem.id
    );

    if (index === -1) {
      return NextResponse.json(
        {
          success: false,
          message: "Menu item not found",
        },
        { status: 404 }
      );
    }

    menu[index] = updatedItem;

    await fs.writeFile(filePath, JSON.stringify(menu, null, 2));

    return NextResponse.json({
      success: true,
      message: "Menu updated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}
//delete item
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    const file = await fs.readFile(filePath, "utf-8");
    const menu = JSON.parse(file);

    const updatedMenu = menu.filter(
      (item: { id: number }) => item.id !== id
    );

    await fs.writeFile(
      filePath,
      JSON.stringify(updatedMenu, null, 2)
    );

    return NextResponse.json({
      success: true,
      message: "Menu item deleted successfully",
    });

  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}



 

