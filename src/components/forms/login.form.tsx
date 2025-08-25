import { yupResolver } from "@hookform/resolvers/yup";
import type { ILoginData } from "../../interface/auth.interface"
import Button from "../common/button"
import Input from "../common/inputs/input"
import { useForm } from "react-hook-form"
import * as yup from "yup";
import axios from "axios";

const loginSchema = yup.object({
    email:yup.string().required('Email is required').email('Invalid email format'),
    password:yup.string().required('Password is required')
})


const LoginForm = () => {

    const {register,handleSubmit,formState:{errors}} = useForm({
            defaultValues:{
                email:'',
                password:'' 
            },
            resolver:yupResolver(loginSchema)
    })

    console.log(errors)


    const login = async (data: ILoginData) => {
        try {
            const response = await axios.post('https://travel-management-server-cw48.onrender.com/api/auth/login', data)
            return response.data

        } catch (error) {
            console.log(error)
        }
    }



    const onSubmit = async(data:ILoginData) => {
      
         try {

            console.log("Form submitted", data)
            const response = await login(data)
            console.log('On submit response', response)

        } catch (error) {
            console.log(error)

        }

    }

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-6 flex flex-col gap-4">
                    {/* email input */}
                    <Input
                        label="Email"
                        id="email"
                        placeholder={"yourmail@gmail.com"}
                        type="text"
                        key={'email_input'}
                        required={true}
                        name='email'
                        register={register}
                        error={errors.email?.message}
                    
                    />

                
                    {/* password */}
                    <Input
                        label="Password"
                        id="password"
                        placeholder="xxxxxxxxxxxxx"
                        type="password"
                        required={true}
                        name='password'
                        register={register}
                        error={errors.password?.message}

                    />

                    

                    {/* button */}
                    <div className="w-full mt-6">
                       <Button 
                        label="Sign In"
                        type="submit"
                       />
                    </div>
                </div>
            </form>
        </div>
    )
}

export default LoginForm