"use client"
import { zodResolver } from "@hookform/resolvers/zod"

import * as z from "zod"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "./ui/form"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { useForm } from "react-hook-form"
import Link from "next/link"
import { signIn } from "next-auth/react"

const formSchema = z.object({
  email: z.string(),
  password: z.string(),
})

export function LoginForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        email: "",
        password: "",
    },
  })
  function onSubmit(value: z.infer<typeof formSchema>) {
    console.log(value)
    signIn("credentials",{
      callbackUrl:"/",
      ...value
    })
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
       Signin
          </Button>
          <p>don't have an account ?<Link className="underline" href={"/signup"}>Signup</Link> </p>
        </form>
      </Form>

  </div>
)
}