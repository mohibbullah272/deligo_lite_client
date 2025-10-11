"use client"
import { zodResolver } from "@hookform/resolvers/zod"

import * as z from "zod"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "./ui/form"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { useForm } from "react-hook-form"
import Link from "next/link"

import { toast } from "sonner"
import { useRouter } from "next/navigation"


const formSchema = z.object({
  email: z.string(),
  password: z.string(),
  name:z.string()
})

export function SignupForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        email: "",
        password: "",
        name:""
    },
  })
  const router = useRouter()
 async function onSubmit(value: z.infer<typeof formSchema>) {
try {
   const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/auth/signup`,{
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(value),
  }) 
if(res.ok){
    toast.success('account created ! please login now and confirm its you')
    router.push('/signin')
}else{
    toast.error('something went wrong')
}
} catch (error) {
    toast.error('something went wrong')
}

  }

return (
  <div className="bg-black/5 backdrop-blur-3xl shadow-md p-10 rounded-3xl">
 <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 max-w-4xl mx-auto"
        >
       
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="relative">
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    required
                    className="border-2 border-gray-950"
                    placeholder="Enter your Name"
                  />
                </FormControl>

   
           
                <FormDescription className="sr-only">
                write your email above
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="relative">
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    required
                    className="border-2 border-gray-950"
                    placeholder="Enter your email eg:abc@gmail.com"
                  />
                </FormControl>

   
           
                <FormDescription className="sr-only">
                write your email above
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="relative">
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    required
                    className="border-2 border-gray-950"
                    placeholder="Enter your 8 digit password"
                  />
                </FormControl>

   
           
                <FormDescription className="sr-only">
                 Enter you password
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button className="w-full" type="submit">
    Signup
          </Button>
          <p>Already have an account ?<Link className="underline" href={"/signin"}>Signin</Link> </p>
        </form>
      </Form>

  </div>
)
}