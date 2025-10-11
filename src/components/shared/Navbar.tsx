"use client"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import Link from "next/link"
import Logo from "./Logo"
import { signOut, useSession } from "next-auth/react"
import { LogOut, ShoppingCart } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,

  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navigationLinks = [
  { href: "/", label: "Home", },
  { href: "/about", label: "About" },
  { href: "/rides", label: "Rides" },
  { href: "/foods", label: "Foods" },
]
export default function Navbar() {
  const user = useSession()

  return (
    <header className="border-b px-4 md:px-6">
      <div className="flex h-16 items-center justify-between gap-4">
        {/* Left side */}
        <div className="flex items-center gap-2">
          {/* Mobile menu trigger */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                className="group size-8 md:hidden"
                variant="ghost"
                size="icon"
              >
                <svg
                  className="pointer-events-none"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 12L20 12"
                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                  />
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-36 p-1 md:hidden">
              <NavigationMenu className="max-w-none *:w-full">
                <NavigationMenuList className="flex-col items-start gap-0 md:gap-2">
                  {navigationLinks.map((link, index) => (
                    <NavigationMenuItem key={index} className="w-full">
                      <Link
                        href={link.href}
                        className="py-1.5"
                
                      >
                        {link.label}
                      </Link>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </PopoverContent>
          </Popover>
          {/* Main nav */}
          <div className="flex items-center gap-6">
            <Link href="/" className="text-primary hover:text-primary/90">
      <Logo></Logo>
            </Link>
            {/* Navigation menu */}
            <NavigationMenu className="max-md:hidden">
              <NavigationMenuList className="gap-2">
                {navigationLinks.map((link, index) => (
                  <NavigationMenuItem key={index}>
                    <Link
             
                      href={link.href}
                      className="text-muted-foreground hover:text-primary py-1.5 font-medium"
                    >
                      {link.label}
                    </Link>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>
        {/* Right side */}
{
 user.data?.user.name? (<div className="flex items-center gap-5">
  <div className="bg-red-500 text-white rounded-full p-2 ">
    <DropdownMenu>
  <DropdownMenuTrigger><p>{user?.data?.user?.name.slice(0,2).toUpperCase()}</p></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem><Link className="flex items-center gap-2" href={'/food-order-confirm'}>Food Cart <ShoppingCart></ShoppingCart></Link></DropdownMenuItem>
    <DropdownMenuItem><Link className="flex items-center gap-2" href={'/ride-confirm'}>Ride Cart <ShoppingCart></ShoppingCart></Link></DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
  </div>
  <Button variant="ghost"  onClick={()=>signOut()} className="flex  items-center gap-2">Logout <LogOut></LogOut></Button>
 </div>):(<div className="flex items-center gap-2">
 <Button asChild variant="ghost" size="sm" className="text-sm">
   <Link href="/signin">Sign In</Link>
 </Button>
 <Button asChild size="sm" className="text-sm">
   <Link href="/signup">Get Started</Link>
 </Button>
</div>)
}
      </div>
    </header>
  )
}
