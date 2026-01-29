'use client'

import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {LoginFormSchema, loginFormSchema} from "~/schema/login-form.schema";
import {FieldGroup} from "~/components/ui/field";
import FormField from "~/components/shared/FormField";
import {Loader2, ArrowLeft} from "lucide-react";
import {Button} from "~/components/ui/button";
import {useState} from "react";
import Link from "next/link";
import {Separator} from "~/components/ui/separator";
import {toast} from "sonner";
import {useRouter} from "next/navigation";
import {loginAction} from "~/app/actions/login.action";

const Page = () => {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<LoginFormSchema>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: ''
    },
  })

  const onsubmit = async (data: LoginFormSchema) => {
    setIsSubmitting(true);
    const { error } = await loginAction(data)
    if (error) {
      toast.error(error.message);
      setIsSubmitting(false);
    } else {
      router.refresh();
      router.replace('/admin')
    }
  }

  return (
    <main className='flex-1'>
      <div className='flex items-center justify-center min-h-screen container px-3'>
        <div className='rounded-sm border border-border p-5 w-full max-w-md'>
          <Link className='flex items-center gap-2 text-sm' href='/home'>
            <ArrowLeft className='w-4 h-4'/>
            Back to home
          </Link>

          <Separator className='my-4'/>

          <form id='login-form' onSubmit={form.handleSubmit(onsubmit)}>
            <FieldGroup>
              <FormField
                control={form.control}
                name='email'
                type='email'
                label="Email"
                placeholder="example@gmail.com"
              />
              <FormField
                control={form.control}
                name='password'
                type='password'
                label="Password"
                placeholder="••••••"
              />
            </FieldGroup>
          </form>
          <Button
            type="submit"
            form='login-form'
            className="w-full cursor-pointer mt-6 font-semibold"
            size="sm"
            disabled={isSubmitting}
          >
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
            {isSubmitting ? "Loading..." : "Login"}
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Page;