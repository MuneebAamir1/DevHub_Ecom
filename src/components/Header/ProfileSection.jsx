function ProfileSection({ icon, bellowText }) {
  return (
    <button className="flex flex-col justify-center items-center gap-2 cursor-pointer hover:opacity-75 transition-opacity">
      <img src={`/icons/${icon}.svg`} alt={`${icon} button`} />
      <span className="text-[#8B96A5] text-[12px]">{bellowText}</span>
    </button>
  );
}

export default ProfileSection;