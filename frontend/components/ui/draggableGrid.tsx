"use client";

import RoomMap from "@/app/airport/map/devicemarkers";
import { DndContext, useDraggable, DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";

const TILE_SIZE = 200; 
const GRID_WIDTH = 900;
const GRID_HEIGHT = 600;

const INITIAL_ITEMS = [
  { id: "A", x: 100, y: 75, text: "Zone A", backgroundColor: "#ff6347", image: "" },
  { id: "B", x: 350, y: 75, text: "Zone B", backgroundColor: "#4682b4", image: "https://letsenhance.io/static/73136da51c245e80edc6ccfe44888a99/1015f/MainBefore.jpg" },
  { id: "C", x: 100, y: 325, text: "Zone C", backgroundColor: "#32cd32", image: "" },
  { id: "D", x: 350, y: 325, text: "Zone D", backgroundColor: "#ff69b4", image: "https://www.nerdwallet.com/tachyon/2021/04/GettyImages-172672886.jpg?resize=2400%2C1440" },
  { id: "E", x: 600, y: 75, text: "Zone E", backgroundColor: "#3cb371", image: "" },
  { id: "F", x: 600, y: 325, text: "Zone F", backgroundColor: "#8a2be2", image: "https://media.istockphoto.com/id/1254973568/photo/empty-airport-terminal-lounge-with-airplane-on-background.jpg?s=612x612&w=0&k=20&c=WoX_hcz_igZ1NNRlwwR9Cc_EjjL4Ncf_hoTMDatg2AU=" },
];

export default function FreeGrid() {
  const [items, setItems] = useState(INITIAL_ITEMS);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    const activeId = active.id;

    setItems((prev) => {
      return prev.map((item) => {
        if (item.id === activeId) {
          let newX = item.x + delta.x;
          let newY = item.y + delta.y;
          newX = Math.max(0, Math.min(GRID_WIDTH - TILE_SIZE, newX));
          newY = Math.max(0, Math.min(GRID_HEIGHT - TILE_SIZE, newY));

          // Handle collision and ensure enough space around the tile
          let adjustedX = newX;
          let adjustedY = newY;
          let safe = false;
          let attempts = 0;

          // adjusting til no collision
          while (!safe && attempts < 15) {
            safe = true;
            for (let other of prev) {
              if (other.id !== activeId && isColliding(adjustedX, adjustedY, other)) {
                safe = false;

                // Push the tile away 
                if (Math.abs(adjustedX - other.x) < TILE_SIZE) {
                  adjustedX = adjustedX > other.x ? other.x + TILE_SIZE : other.x - TILE_SIZE;
                }
                if (Math.abs(adjustedY - other.y) < TILE_SIZE) {
                  adjustedY = adjustedY > other.y ? other.y + TILE_SIZE : other.y - TILE_SIZE;
                }

                // Keep tile in grid 
                adjustedX = Math.max(0, Math.min(GRID_WIDTH - TILE_SIZE, adjustedX));
                adjustedY = Math.max(0, Math.min(GRID_HEIGHT - TILE_SIZE, adjustedY));
              }
            }
            attempts++;
          }

          if (!safe) {
            return { ...item, x: item.x, y: item.y }; // Revert to original pos
          }

          return { ...item, x: adjustedX, y: adjustedY };
        }
        return item;
      });
    });
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="relative w-[900px] h-[600px] bg-gray-800 border border-gray-300 rounded-lg overflow-hidden">
        {items.map((item) => (
          <DraggableTile
            key={item.id}
            id={item.id}
            x={item.x}
            y={item.y}
            text={item.text}
            backgroundColor={item.backgroundColor}
            image={item.image}
            content={<RoomMap />}
          />
        ))}
      </div>
    </DndContext>
  );
}

function DraggableTile({
  id,
  x,
  y,
  text,
  backgroundColor,
  image,
  content,
}: {
  id: string;
  x: number;
  y: number;
  text: string;
  backgroundColor: string;
  image: string;
  content: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, isDragging, transform } = useDraggable({
    id,
  });

  const style: React.CSSProperties = {
    left: x,
    top: y,
    position: "absolute",
    width: TILE_SIZE,
    height: TILE_SIZE,
    backgroundColor: backgroundColor || "#0070f3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: "bold",
    cursor: isDragging ? "grabbing" : "grab",
    userSelect: "none",
    transform: CSS.Transform.toString(transform),
    backgroundImage: image ? `url(${image})` : "", 
    backgroundSize: "cover", //
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className="relative overflow-hidden flex items-center justify-center bg-blue-500 text-white text-lg font-bold rounded-lg shadow-md cursor-grab active:cursor-grabbing"
    >
       {/* Display the text inside the tile */}
{/*       <div className="absolute inset-0 flex-col flex items-center justify-center">
        {text}
        {content}
      </div> */}

        <div className="absolute inset-0 flex justify-center w-full h-full text-black">
            {text}
            <div className="absolute inset-0 flex items-center justify-center">{content}</div>
        </div>
    </div>
  );
}

function isColliding(x: number, y: number, other: { x: number; y: number }) {
  return (
    x < other.x + TILE_SIZE &&
    x + TILE_SIZE > other.x &&
    y < other.y + TILE_SIZE &&
    y + TILE_SIZE > other.y
  );
}
