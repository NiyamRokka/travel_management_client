import { yupResolver } from "@hookform/resolvers/yup";
import type { IRegisterData } from "../../interface/auth.interface"
import Button from "../common/button"
import Input from "../common/inputs/input"
import { useForm } from "react-hook-form";
import * as yup from "yup";

const registerSchema = yup.object({
    first_name:yup.string().required('First Name is required').min(3,'Atleast 3 characters are required'),
    last_name:yup.string().required('Last Name is required').min(3,'Atleast 3 characters are required'),
    email:yup.string().required('Email is required').email('Invalid email format'),
    password:yup.string().required('Password is required'),
    confirm_password:yup.string().required('Password Confirmation is required'),
    phone:yup.string().min(10,'Atleast 10 characters are required'),
    gender:yup.string().optional()
})


const RegisterForm = () => {

    const { register, handleSubmit,formState:{errors} } = useForm({
        defaultValues: {
            phone: '',
            email: '',
            gender: '',
            password: '',
            last_name: '',
            first_name: '',
            confirm_password: '',

        },
         resolver:yupResolver(registerSchema)
    })
    console.log(errors)





    const onSubmit = (data: IRegisterData) => {
        console.log("form submitted", data)
    }


    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-6 flex flex-col gap-2">
                    <div className="grid md:grid-cols-2 gap-4">
                        <Input
                            label="First Name"
                            id="first_name"
                            placeholder={"John"}
                            type="text"
                            key={'first_name_input'}
                            required={true}
                            name='first_name'
                            register={register}
                            error={errors.first_name?.message}

                        />
                        <Input
                            label="Last Name"
                            id="last_name"
                            placeholder={"Doe"}
                            type="text"
                            key={'last_name_input'}
                            required={true}
                            name='last_name'
                            register={register}
                            error={errors.last_name?.message}

                        />
                    </div>

                    {/* email input */}
                    <Input
                        label="Email"
                        id="email"
                        placeholder={"example@gmail.com"}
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


                    {/* confirm password */}
                    <Input
                        label="Confirm Password"
                        id="confirm_password"
                        placeholder="xxxxxxxxxxxxx"
                        type="password"
                        required={true}
                        name='confirm_password'
                        register={register}
                        error={errors.confirm_password?.message}

                    />

                     <div className="grid md:grid-cols-2 gap-4">
                    {/* phone */}
                    <Input
                        label="Phone"
                        id="phone"
                        placeholder="9865487678"
                        type="text"
                        name='phone'
                        register={register}
                        error={errors.phone?.message}

                    />

                    {/* Gender*/}
                    <Input
                        label="Gender"
                        id="phone"
                        placeholder="Male"
                        type="text"
                        name='phone'
                        register={register}
                    

                    />
                    </div>



                    {/* button */}
                    <div className="w-full mt-6">
                        <Button
                            label="Sign Up"
                            type="submit"
                        />
                    </div>
                </div>
            </form>
        </div>
    )
}

export default RegisterForm