import Image from "next/image";
//import { cn } from "cn";

export default function Home() {
  const strings = [
    [
      "e",
      "f",
      "fs",
      "g",
      "gs",
      "a",
      "as",
      "b",
      "c",
      "cs",
      "d",
      "ds",
      "e",
      "f",
      "fs",
    ],
    [
      "b",
      "c",
      "cs",
      "d",
      "ds",
      "e",
      "f",
      "fs",
      "g",
      "gs",
      "a",
      "as",
      "b",
      "c",
      "cs",
    ],
    [
      "g",
      "gs",
      "a",
      "as",
      "b",
      "c",
      "cs",
      "d",
      "ds",
      "e",
      "f",
      "fs",
      "g",
      "gs",
      "a",
    ],
    [
      "d",
      "ds",
      "e",
      "f",
      "fs",
      "g",
      "gs",
      "a",
      "as",
      "b",
      "c",
      "cs",
      "d",
      "ds",
      "e",
    ],
    [
      "a",
      "as",
      "b",
      "c",
      "cs",
      "d",
      "ds",
      "e",
      "f",
      "fs",
      "g",
      "gs",
      "a",
      "as",
      "b",
    ],
    [
      "e",
      "f",
      "fs",
      "g",
      "gs",
      "a",
      "as",
      "b",
      "c",
      "cs",
      "d",
      "ds",
      "e",
      "f",
      "fs",
    ],
  ];

  const off = ["cs", "ds", "fs", "gs", "as"];

  return (
    <>
      {strings.map((string, stringIndex) => {
        return (
          <div className="flex mt-1 ml-10" key={stringIndex}>
            {string.map((hn, index) => {
              const width = index
                ? Math.round(Math.pow(2, -index / 12) * 100)
                : 60;
              const fretBorderColour =
                hn == "c" ? "border-gray-400" : "border-black";
              const fretMarkerClasses = [0, 3, 5, 7, 9, 12].includes(index)
                ? `border-r-5 ${fretBorderColour}`
                : "";
              const someOff = off.indexOf(hn) !== -1 ? "" : hn;
              return (
                <div
                  style={{ width: `${width}px` }}
                  className={`${someOff} py-4 rounded-lg ml-2 pr-2 shadow-xl 
                    text-right text-sm font-mono
                    ${fretMarkerClasses}
                    `}
                  key={index}
                >
                  <p>
                    {/* [3, 5, 7, 9, 12].includes(index) && "⬤" */}
                    {index == 0 && `${stringIndex + 1}:o `}
                    {string[index].replace("s", "♯").toUpperCase()}
                    {/* {index ? index : ""} */}
                  </p>
                </div>
              );
            })}
          </div>
        );
      })}

      <div className="grid grid-flow-control grid-cols-7 mt-4">
        <div className="border min-h-50 rounded-lg ml-2 shadow-xl relative c">
          <div className="min-h-50 align-bottom">
            C
          </div>
          <div className="border min-h-30 rounded-lg absolute top-0 -right-10 min-w-20 cs" style={{ zIndex: 20 }}>
            C#
          </div>
        </div>
        <div className="border min-h-50 rounded-lg ml-2 shadow-xl relative d">
          <div className="mt-20">
            D
          </div>
          <div className="border min-h-50 rounded-lg absolute top-0 -right-10 min-w-20 ds"  style={{ zIndex: 20 }}>
            D#
          </div>
        </div>
        <div className="border min-h-50 py-4 rounded-lg ml-2 shadow-xl relative">
          E
        </div>
        <div className="border min-h-50 py-4 rounded-lg ml-2 shadow-xl relative">
          <div className="mt-20">F</div>
          <div className="border min-h-35 rounded-lg absolute top-0 -right-10 min-w-20 text-white bg-black">
            F#
          </div>
        </div>
        <div className="border min-h-50 py-4 rounded-lg ml-2 shadow-xl relative">
          in5
        </div>
        <div className="border min-h-50 py-4 rounded-lg ml-2 shadow-xl relative">
          in6
        </div>
        <div className="border min-h-50 py-4 rounded-lg ml-2 shadow-xl relative">
          in7
        </div>
      </div>
    </>
  );
}
