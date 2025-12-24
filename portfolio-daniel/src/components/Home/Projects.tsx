import { Project } from '@/types/Home'
import Image from 'next/image'
import Link from 'next/link'

interface ProjectsProps {
  projects: Project[]
}

export const Projects = ({ projects }: ProjectsProps) => {
  return (
    <article className="space-y-16 flex flex-col items-center xl:items-start text-center xl_text-left">
      <h2 className="text-2xl md:text-4xl">Projetos Recentes</h2>
      <ul className="flex flex-wrap gap-10 justify-center xl:justify-start ">
        {projects.map(({ url, name, image }, index) => (
          <li className="text-md relative" key={name + index}>
            <Link href={url} target="_blank">
              <Image
                src={image.foto}
                alt={image.alt}
                width={300}
                height={300}
                className="object-cover rounded-2xl h-[18.75rem] mb-4 hoverable:scale-105 transition-all"
              />
              <span>{name}</span>
              <div className="bg-h-blue-500 rounded-xl w-12 h-12 text-center flex justify-center items-center text-3xl absolute bottom-[1.25rem] right-[-1.25rem]">
                <span>{index + 1}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}
