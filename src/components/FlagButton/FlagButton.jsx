export default function FlagButton({ handleModal, country, index }) {
  return (
    <button
      onClick={() => handleModal(index)}
      className="border border-slate-400 p-1 rounded-xl bg-blue_Europe/50 max-w-[160px] h-[128px] transition-transform duration-200 hover:-translate-y-0.5 relative group"
    >
      <p className="absolute top-2 left-2 bg-slate-50 text-black text-xs py-1 px-2 rounded-full ring opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {country.name.common}
      </p>
      <img
        src={country.flags.svg}
        alt={country.flags.alt}
        className="object-cover object-center w-full h-full rounded-lg pointer-events-none"
      />
    </button>
  );
}
