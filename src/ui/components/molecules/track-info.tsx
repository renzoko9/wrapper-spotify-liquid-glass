interface TrackInfoProps {
  name: string;
  artists: string;
}

export function TrackInfo({ name, artists }: TrackInfoProps) {
  return (
    <div className="relative z-10 px-7 pb-3 text-center">
      <p className="truncate text-base font-semibold text-[#ffffffe8]">
        {name}
      </p>
      <p className="mt-0.5 truncate text-[13px] text-[#ffffffa0]">
        {artists}
      </p>
    </div>
  );
}
