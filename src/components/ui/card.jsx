export function Card({ icon, alt, title, desc, onClick }) {
  const handleKeyDown = (event) => {
    if (onClick && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={
        "min-w-0 overflow-hidden border border-[#cfd6e8] rounded-lg p-6 duration-1000 cursor-pointer hover:border-[#125ced] focus-visible:outline-2 focus-visible:outline-[#125ced]"
      }
    >
      <div className="mb-2">
        {icon} {alt}
      </div>
      <h3 className="text-2xl mb-2">{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

export function Card2({ img, alt, title, desc }) {
  return (
    <div className="min-w-0 overflow-hidden cursor-pointer duration-1000 hover:text-[#125ced]">
      <div className="w-full object-cover object-center aspect-3/2 block overflow-hidden rounded-lg mb-2">
        {img}
        {alt}
      </div>
      <h3 className="text-xl mb-2">{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
