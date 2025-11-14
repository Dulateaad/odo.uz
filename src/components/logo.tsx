import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Image
        src="https://quick-emerald-wkwtd0w7sm.edgeone.app/photo_5242593676465212257_x.jpg"
        alt="ODO.UZ Logo"
        width={100}
        height={34}
        className="object-contain"
      />
    </div>
  );
}
