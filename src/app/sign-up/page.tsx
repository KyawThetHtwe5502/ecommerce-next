import Image from "next/image";
import signup from   '../../../public/images/singup.png'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
const SignUp = () => {
  return (<section className="grid grid-cols-1 md:grid-cols-2 gap-32 items-center py-20">
    <div className="bg-[#CBE4E8] pt-16">
        <Image src={signup} alt='logo' width={1000} height={1000}/>
    </div>
    <div>
      <h2 className="text-4xl font-medium mb-6">Create an account</h2>
      <p >Enter your details below</p>
      <div className="w-full space-y-10 mt-12">
        <Input type="text" placeholder="Name" className="focus-visible:ring-0 border-0 rounded-none shadow-none px-0 border-b" />
        <Input type="email" placeholder="Email" className="focus-visible:ring-0 border-0 rounded-none shadow-none px-0 border-b" />
        <Input type="password" placeholder="Password" className="focus-visible:ring-0 border-0 rounded-none shadow-none px-0 border-b" />
        <Button className="bg-red-500 text-white w-full py-6">Create Account</Button>
      </div>
      <p className="mt-5 text-center "><span>Already have account?</span> <Link href={'/sign-in'} className="underline font-medium pr-4">Login</Link></p>
    </div>
  </section>);
}   

export default SignUp;