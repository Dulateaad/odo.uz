import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Image
        src="https://quick-emerald-wkwtd0w7sm.edgeone.app/photo_5242593676465212257_x.jpg"
        alt="ODO.UZ Logo"
        width={120}
        height={40}
        className="object-contain"
      />
    </div>
  );
}
