import { Breadcrumb, BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator, } from '@/components/ui/breadcrumb'
import { SlashIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

interface BreadCrumbProps {
  title?: string;
  link: string;
}

const BreadCrumb = ({title,link}:BreadCrumbProps) => {
  return (
    <Breadcrumb>
     <BreadcrumbList>
        <BreadcrumbItem className='text-gray-500 hover:text-gray-700 transition-all'>
          <BreadcrumbLink asChild>
            <Link href="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href={link}>{title}</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default BreadCrumb