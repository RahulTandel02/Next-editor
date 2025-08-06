"use client";
import { useEffect, useRef } from "react";

export default function UpdateBlog() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // const canvas: any = canvasRef.current;
    const container: any = containerRef.current;

    // if (!canvas) return;
    console.log(container);
    if (container) {
      container.tabIndex = 0;
      container.focus();
      // container.addEventListener("keypress", handleInput);
    }

    // canvas.width = window.innerWidth;
    // canvas.height = window.innerHeight;

    // ctx.fillStyle = "red";
    // ctx.fillRect(50, 50, 100, 100);
  }, []);

  function handleInput($event: any) {
    // Keys like shift, enter space does some function
    // keys are entered twice this function is called twice
    // Find a way to enter the data in single p tag until user types in enter
    const container: any = containerRef.current;
    if (!container) return;
    const blinker = document.getElementById("blinker");
    const div = document.getElementById("editor");

    if ($event.key === "Enter") {
      const tags = document.getElementsByTagName("p");
      const filteredTags = [];
      for (let i = 0; i < tags.length; i++) {
        if (tags[i].id.includes("editor-p")) {
          filteredTags.push(tags[i]);
        }
      }
      const newEle = document.createElement("p");
      newEle.classList = "block";
      newEle.id = `editor-p-${filteredTags.length}`;
      div?.appendChild(newEle);
      // blinker?.before(newEle);
    }
    if ($event.key.length === 1) {
      const tags = document.getElementsByTagName("p");
      if (tags.length === 0) {
        const newEle = document.createElement("p");
        newEle.innerHTML = $event.key;
        newEle.classList = "block text-5";
        newEle.id = "editor-p-0";
        div?.appendChild(newEle);
        // blinker?.before(newEle);
      } else {
        const newEle = tags[tags.length - 1];
        newEle.innerHTML += $event.key;
      }
    }

    if ($event.key === "Backspace") {
      const pTag = document.getElementById("editor-p");
      const text = pTag?.textContent;
      const data = text?.slice(0, text.length - 1);
      pTag!.textContent! = data!;
      // pTag!.textContent! = "asdasd";
    }
    // blinker?.classList.forEach((className) => {
    // if(className.includes('right'))
    // })
    // const canvas: any = canvasRef.current;
    // if (!canvas) return;
    // const ctx = canvas.getContext("2d");
    // ctx.font = "100px Arial";

    // ctx.fillText($event.key, 100, 100);
    // ctx.fillText($event.key, 200, 100);
  }

  return (
    <>
      <button>Bold</button>
      <div
        autoFocus
        className="flex flex-col align-center border-2 rounded-lg border-gray-200 h-200 w-300 shadow-lg p-3"
        // ref={containerRef}
        // onKeyDown={handleInput}
        contentEditable="true"
      >
        <div className="h-fit w-fit" id="editor"></div>
        {/* <div
        id="blinker"
        className="blink h-5 w-0.5 bg-black-200 bg-gray-500 inline-block"
        ></div> */}
        {/* <canvas
        ref={canvasRef}
        ></canvas> */}
      </div>
    </>
  );
}
