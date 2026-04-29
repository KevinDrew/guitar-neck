import Image from "next/image";
//import { cn } from "cn";

export default function Home() {
  const keys = [
    "c",
    "cs",
    "b",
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
  ];



  return (
    <>
      <div className="grid grid-cols-7 mt-1 ml-10 max-w-250 bg-gray-200">
        {/* {keys.map((hn, index) => {
          const isSharp = hn.includes("s");
          return (
            <div
              // style={{ width: `${width}px` }}
              className={`${hn}`}
              key={index}
            >
              <p>
                {[3, 5, 7, 9, 12].includes(index) && "⬤"}
                {index ? index : ""}
              </p>
            </div>
          );
        })} */}
        <div className="f border-2 border-black min-h-100" style={{ position: "absolute" }}>
          <p>F</p>
          <div className="fs border-2 border-black min-h-50 ml-5 max-w-10" style={{ marginRight: "-2em", zIndex: 1, position: "relative" }}>
            <p>F#</p>
          </div>
        </div>
        <div className="g border-2 border-black min-h-100" style={{ position: "absolute" }}>
          <p>G</p>
          <div className="gs border-2 border-black min-h-50 ml-5 max-w-10" style={{ marginRight: "0", zIndex: 1, position: "relative" }}>
            <p>G#</p>
          </div>
        </div>
      </div>
    </>
  );
}
