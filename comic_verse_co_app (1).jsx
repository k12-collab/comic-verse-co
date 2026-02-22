import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, BookOpen, Sparkles, Blocks } from "lucide-react";

export default function ComicVerseCo() {
  const [view, setView] = useState("home");
  const [comics, setComics] = useState([]);
  const [title, setTitle] = useState("");
  const [panels, setPanels] = useState([{ text: "" }]);

  // Block Builder State
  const gridSize = 12;
  const createEmptyGrid = () =>
    Array(gridSize)
      .fill(null)
      .map(() => Array(gridSize).fill(null));

  const [grid, setGrid] = useState(createEmptyGrid());
  const [selectedColor, setSelectedColor] = useState("#22c55e");

  const colors = [
    "#22c55e", // grass
    "#92400e", // dirt
    "#60a5fa", // water
    "#6b7280", // stone
    "#facc15", // gold
    "#ef4444", // lava
  ];

  const addPanel = () => {
    setPanels([...panels, { text: "" }]);
  };

  const updatePanel = (index, value) => {
    const updated = [...panels];
    updated[index].text = value;
    setPanels(updated);
  };

  const publishComic = () => {
    if (!title.trim()) return;
    setComics([...comics, { title, panels }]);
    setTitle("");
    setPanels([{ text: "" }]);
    setView("home");
  };

  const toggleBlock = (row, col) => {
    const newGrid = grid.map((r) => [...r]);
    newGrid[row][col] =
      newGrid[row][col] === selectedColor ? null : selectedColor;
    setGrid(newGrid);
  };

  const resetGrid = () => {
    setGrid(createEmptyGrid());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-6">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-6 text-center"
        >
          ComicVerse Co ✨
        </motion.h1>

        {view === "home" && (
          <div className="space-y-6">
            <div className="flex justify-center gap-4 flex-wrap">
              <Button
                onClick={() => setView("create")}
                className="rounded-2xl px-6 py-4 text-lg"
              >
                <Plus className="mr-2" /> Create Comic
              </Button>

              <Button
                onClick={() => setView("builder")}
                variant="secondary"
                className="rounded-2xl px-6 py-4 text-lg"
              >
                <Blocks className="mr-2" /> Block Builder
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {comics.map((comic, index) => (
                <Card key={index} className="rounded-2xl shadow-lg">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                      <BookOpen size={20} /> {comic.title}
                    </h2>
                    <div className="space-y-3">
                      {comic.panels.map((panel, i) => (
                        <div
                          key={i}
                          className="border rounded-xl p-3 bg-white"
                        >
                          {panel.text}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {view === "create" && (
          <div className="space-y-6">
            <Card className="rounded-2xl shadow-xl">
              <CardContent className="p-6 space-y-4">
                <Input
                  placeholder="Comic Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-lg"
                />

                {panels.map((panel, index) => (
                  <Textarea
                    key={index}
                    placeholder={`Panel ${index + 1} dialogue or description...`}
                    value={panel.text}
                    onChange={(e) =>
                      updatePanel(index, e.target.value)
                    }
                    className="min-h-[80px]"
                  />
                ))}

                <div className="flex gap-3 flex-wrap">
                  <Button onClick={addPanel} variant="secondary">
                    <Sparkles className="mr-2" /> Add Panel
                  </Button>
                  <Button onClick={publishComic}>
                    Publish Comic
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setView("home")}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {view === "builder" && (
          <div className="space-y-6">
            <Card className="rounded-2xl shadow-xl">
              <CardContent className="p-6 space-y-6">
                <h2 className="text-2xl font-bold text-center">
                  🧱 Block Builder Mode
                </h2>

                <div className="flex justify-center gap-3 flex-wrap">
                  {colors.map((color, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-lg cursor-pointer border-2 ${
                        selectedColor === color
                          ? "border-black"
                          : "border-transparent"
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <div className="flex justify-center">
                  <div
                    className="grid"
                    style={{
                      gridTemplateColumns: `repeat(${gridSize}, 30px)`,
                    }}
                  >
                    {grid.map((row, rowIndex) =>
                      row.map((cell, colIndex) => (
                        <div
                          key={`${rowIndex}-${colIndex}`}
                          onClick={() => toggleBlock(rowIndex, colIndex)}
                          className="w-[30px] h-[30px] border border-gray-300 cursor-pointer"
                          style={{ backgroundColor: cell || "white" }}
                        />
                      ))
                    )}
                  </div>
                </div>

                <div className="flex justify-center gap-4">
                  <Button onClick={resetGrid} variant="secondary">
                    Reset World
                  </Button>
                  <Button onClick={() => setView("home")} variant="ghost">
                    Back Home
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
