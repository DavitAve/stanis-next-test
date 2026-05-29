"use html";
"use client";

import React, { useState, useSyncExternalStore } from "react";
import { useAppSelector, useAppDispatch } from "../store";
import { setTileAtLocation, clearGrid } from "../store/designSlice";

const subscribe = () => () => {};

const getSnapshot = () =>
  typeof window !== "undefined" &&
  ("ontouchstart" in window || navigator.maxTouchPoints > 0);

const getServerSnapshot = () => false;

export default function DesignToolSection() {
  const dispatch = useAppDispatch();

  const grid = useAppSelector((state) => state.design.grid);
  const paletteTiles = useAppSelector((state) => state.cart.items);

  const [selectedPaletteTileId, setSelectedPaletteTileId] = useState<
    string | null
  >(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const isTouchDevice = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const createDragImage = (e: React.DragEvent, bgClasses: string) => {
    if (!bgClasses) return;

    const dragImg = document.createElement("div");
    dragImg.className = `w-10 h-10 border border-graphite/40 rounded-sm fixed ${bgClasses}`;

    dragImg.style.top = "-1000px";
    dragImg.style.left = "-1000px";
    document.body.appendChild(dragImg);

    e.dataTransfer.setDragImage(dragImg, 20, 20);

    setTimeout(() => {
      document.body.removeChild(dragImg);
    }, 0);
  };

  const handlePaletteDragStart = (
    e: React.DragEvent,
    tileId: string,
    bgClasses: string,
  ) => {
    setSelectedPaletteTileId(null);

    const dragData = { type: "palette", tileId };
    e.dataTransfer.setData("application/json", JSON.stringify(dragData));

    createDragImage(e, bgClasses);
  };

  const handleGridDragStart = (
    e: React.DragEvent,
    tileId: string,
    fromIndex: number,
    bgClasses: string,
  ) => {
    setSelectedPaletteTileId(null);

    const dragData = { type: "grid", tileId, fromIndex };
    e.dataTransfer.setData("application/json", JSON.stringify(dragData));

    createDragImage(e, bgClasses);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, toIndex: number) => {
    e.preventDefault();
    setDragOverIndex(null);

    try {
      const rawData = e.dataTransfer.getData("application/json");
      if (!rawData) return;

      const data = JSON.parse(rawData);

      if (data.type === "palette") {
        dispatch(setTileAtLocation({ index: toIndex, tileId: data.tileId }));
      } else if (data.type === "grid") {
        dispatch(setTileAtLocation({ index: data.fromIndex, tileId: null }));
        dispatch(setTileAtLocation({ index: toIndex, tileId: data.tileId }));
      }
    } catch (err) {
      console.error("Failed to parse drag data", err);
    }
  };

  const handleSelectTileFromPalette = (tileId: string) => {
    setSelectedPaletteTileId(selectedPaletteTileId === tileId ? null : tileId);
  };

  const handleCellClick = (index: number) => {
    if (selectedPaletteTileId) {
      dispatch(setTileAtLocation({ index, tileId: selectedPaletteTileId }));
    } else {
      if (grid[index] !== null) {
        dispatch(setTileAtLocation({ index, tileId: null }));
      }
    }
  };

  const getTileImage = (tileId: string | null) => {
    if (!tileId) return null;
    const tile = paletteTiles.find((t) => t.id === tileId);
    return tile ? tile.image : null;
  };

  return (
    <section className="bg-clay border-3 border-graphite p-4 rounded-sm grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 flex flex-col items-center">
        <h3 className="text-sm font-bold uppercase tracking-wider text-center mb-1 text-graphite">
          Visualize Your Order
        </h3>
        <p className="text-[10px] uppercase text-graphite/70 mb-4 text-center font-bold">
          Drag tiles inside the grid or from the palette. Click to place/clear.
        </p>

        <div className="grid grid-cols-6 gap-px p-px bg-graphite/20 border border-graphite/40 w-full aspect-square max-w-95 shadow-sm">
          {grid.map((tileId, index) => {
            const tileImage = getTileImage(tileId);
            const isHovered = dragOverIndex === index;

            return (
              <div
                key={index}
                {...(!isTouchDevice && tileImage ? { draggable: true } : {})}
                onDragStart={(e) =>
                  tileId &&
                  tileImage &&
                  handleGridDragStart(e, tileId, index, tileImage)
                }
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, index)}
                onTouchEnd={
                  isTouchDevice
                    ? (e) => {
                        e.preventDefault();
                        handleCellClick(index);
                      }
                    : undefined
                }
                onClick={
                  !isTouchDevice ? () => handleCellClick(index) : undefined
                }
                style={{ WebkitTapHighlightColor: "transparent" }}
                className={`aspect-square flex items-center justify-center transition-all select-none overflow-hidden relative box-border
                  ${
                    tileImage
                      ? `${tileImage} cursor-pointer md:cursor-grab active:cursor-grabbing shadow-inner`
                      : "bg-sand/60 cursor-crosshair hover:bg-white/40"
                  }
                  ${isHovered ? "bg-denim/30 border-2 border-denim scale-[0.98]" : ""}
                `}
              >
                {!tileImage && (
                  <div className="w-1 h-1 rounded-full bg-graphite/15 pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>

        <button
          onClick={() => {
            dispatch(clearGrid());
            setSelectedPaletteTileId(null);
          }}
          style={{ WebkitTapHighlightColor: "transparent" }}
          className="mt-4 text-[10px] font-bold uppercase tracking-widest text-terracotta border border-terracotta hover:bg-terracotta/10 px-3 py-1 transition-colors rounded-sm active:bg-terracotta/20"
        >
          Clear Design Grid
        </button>
      </div>

      <div className="border-t-3 md:border-t-0 md:border-l-3 border-graphite pt-4 md:pt-0 md:pl-4 flex flex-col">
        <h3 className="text-xs font-bold uppercase tracking-wider text-center mb-3 pb-1 border-b-2 border-graphite">
          Design Palate
        </h3>

        {paletteTiles.length === 0 ? (
          <p className="text-[10px] text-center text-gray-500 uppercase mt-4">
            Add tiles to cart first
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
            {paletteTiles.map((tile) => {
              const isSelected = selectedPaletteTileId === tile.id;
              return (
                <div
                  key={tile.id}
                  {...(!isTouchDevice ? { draggable: true } : {})}
                  onDragStart={(e) =>
                    handlePaletteDragStart(e, tile.id, tile.image)
                  }
                  onTouchEnd={
                    isTouchDevice
                      ? (e) => {
                          e.preventDefault();
                          handleSelectTileFromPalette(tile.id);
                        }
                      : undefined
                  }
                  onClick={
                    !isTouchDevice
                      ? () => handleSelectTileFromPalette(tile.id)
                      : undefined
                  }
                  style={{ WebkitTapHighlightColor: "transparent" }}
                  className={`border-3 p-1.5 bg-sand flex flex-row items-center gap-3 rounded-sm transition-all relative box-border
                    ${isTouchDevice ? "cursor-pointer active:opacity-80" : "cursor-grab active:cursor-grabbing"}
                    ${
                      isSelected
                        ? "border-denim bg-white scale-[1.01] shadow-sm ring-2 ring-denim/20"
                        : "border-graphite hover:border-denim"
                    }
                  `}
                  title={`Select ${tile.name}`}
                >
                  <div
                    className={`w-10 h-10 shrink-0 border border-graphite/20 rounded-sm shadow-inner ${tile.image} pointer-events-none`}
                  />

                  <div className="text-[10px] font-black text-left leading-tight tracking-wide uppercase truncate text-graphite/90 pointer-events-none select-none">
                    {tile.name}
                  </div>

                  {isSelected && (
                    <div className="absolute right-3 w-1.5 h-1.5 bg-denim rounded-full" />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
