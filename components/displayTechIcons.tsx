import React from 'react';
import Image from 'next/image';
import { getTechLogos } from '@/lib/utils';
import { cn } from '@/lib/utils';
// You must also ensure 'cn' utility is imported from '@/lib/utils'

const DisplayTechIcons = async ({ techStack }: TechIconProps) => {
  // Defensive coding (as discussed previously)
  const techIcons = (await getTechLogos(techStack)) || []; 

  return (
    <div className='flex flex-row'>
      {/* FIX: Add 'index' as the second parameter to the map callback */}
      {techIcons.slice(0, 3).map(({ tech, url }, index) => (
        <div 
          key={tech} 
          className={cn(
            "relative group bg-dark-300 rounded-full p-2 flex-center",
            // 'index' is now correctly defined here
            index >= 1 && '-ml-3' 
          )} 
        >
          <span className='tech-tooltip'>{tech}</span>
          <Image 
            src={url} 
            alt={tech} 
            width={100}
            height={100}
            className='size-5' 
          />
        </div>
      ))}
    </div>
  );
};

export default DisplayTechIcons;