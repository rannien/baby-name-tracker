import BabyNameSelector from '@/components/baby-name-selector';
import { BabyName } from '@/types/BabyName';

export default async function Home() {
  const data = await fetch('http://localhost:3000/osszesffi.txt')
  const text = await data.text()
  
  const names = text
    .split('\n')
    .map((name, index) => ({ id: index, name: name.trim() } as BabyName))
  return (
    <div className="min-h-screen p-8 pb-20 gap-16 sm:p-10 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col">
        <BabyNameSelector names={names} />
      </main>
    </div>
  );
}
