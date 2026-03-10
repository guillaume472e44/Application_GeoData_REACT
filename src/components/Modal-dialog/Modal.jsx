import { useEffect } from "react";

export default function Modal({
  closeModal,
  officialName,
  capital,
  languages,
  area,
  population,
}) {
  useEffect(() => {
    document.body.style.overflowY = "hidden";
    return () => (document.body.style.overflowY = "auto");
  }, []);

  return (
    <div
      onClick={closeModal}
      className="fixed z-99 inset-0 bg-gray-800/75 flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-200 w-fit p-8 rounded-lg relative"
      >
        <button
          onClick={closeModal}
          className="bg-red-800 px-2 rounded-md text-white absolute bottom-2 right-2"
        >
          X
        </button>
        <p className="font-bold">
          Official name : <span className="font-normal">{officialName}</span>
        </p>
        <p className="font-bold">
          Capital : <span className="font-normal">{capital}</span>
        </p>
        <p className="font-bold">
          Language{Object.entries(languages).length > 1 && "s"} :{" "}
          <span className="font-normal">
            {Object.entries(languages).map((lang) => lang[1] + " ")}
          </span>
        </p>
        <p className="font-bold">
          Area : <span className="font-normal">{area}km²</span>
        </p>
        <p className="font-bold">
          Population : <span className="font-normal">{population}</span>
        </p>
      </div>
    </div>
  );
}
