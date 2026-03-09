import React, { useEffect, useState } from 'react';
import { useForm, SubmitHandler } from "react-hook-form";
import { PhoneIcon, MapIcon, EnvelopeIcon } from "@heroicons/react/24/solid";
import { PageInfo } from "@/typings";
import emailjs from 'emailjs-com';

type Props = {
    pageInfo: PageInfo;
};

type Inputs = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

function ContactMe({ pageInfo }: Props) {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<Inputs>();
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        emailjs.init("HDTOD24VQ5afbyN0-");
    }, []);

    const onSubmit: SubmitHandler<Inputs> = (formData) => {
        const templateParams = {
            user_name: formData.name,
            user_email: formData.email,
            subject: formData.subject,
            message: formData.message,
        };

        emailjs.send('service_zzl3jxh', 'template_b6p4dqq', templateParams)
            .then(() => {
                setSuccessMessage("Hey, your message has been sent successfully!");
                reset();  // Reset form fields
            }, (error) => {
                console.log('FAILED...', error);
                setSuccessMessage(null); // Clear the message on failure
            });
    };

    return (
        <div className="h-screen relative flex flex-col text-center md:text-left md:flex-row max-w-7xl px-5 md:px-10 justify-evenly mx-auto items-center">
            <h3 className="absolute top-16 2xl:top-24 uppercase tracking-[20px] text-gray-500 text-2xl mt-2">
                Contact
            </h3>
            <div className="flex flex-col space-y-2 sm:space-y-5 md:space-y-10 w-full max-w-lg">
                <h5 className="text-2xl md:text-4xl pb-2 font-semibold text-center">
                     Got what you need.{" "}
                    <span className="decoration-[#F7AB0A]/50 underline">Let&#39;s Talk</span>
                </h5>
                <div className="space-y-2 sm:space-y-5">
                    <div className="flex items-center space-x-5 justify-center">
                        <PhoneIcon className="text-[#F7AB0A] h-7 w-7 animate-pulse" />
                        <p className="text-base sm:text-lg md:text-2xl">{pageInfo.phoneNumber}</p>
                    </div>
                    <div className="flex items-center space-x-5 justify-center">
                        <EnvelopeIcon className="text-[#F7AB0A] h-7 w-7 animate-pulse" />
                        <p className="text-base sm:text-lg md:text-2xl">{pageInfo.email}</p>
                    </div>
                    <div className="flex items-center space-x-5 justify-center">
                        <MapIcon className="text-[#F7AB0A] h-7 w-7 animate-pulse" />
                        <p className="text-base sm:text-lg md:text-2xl">{pageInfo.address}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-2 pt-2  w-full max-w-sm mx-auto">
                    <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2">
                        <input {...register("name", { required: true })} className="contactInput w-full" type="text" placeholder="Name" />
                        <input {...register("email", { required: true })} className="contactInput w-full" type="email" placeholder="Email" />
                    </div>
                    <input {...register("subject", { required: true })} className="contactInput w-full" type="text" placeholder="Subject" />
                    <textarea {...register("message", { required: true })} className="contactInput w-full" placeholder="Message" />
                    <button type="submit" className="bg-[#F7AB0A] py-5 px-10 rounded-md text-black font-bold text-lg">
                        Submit
                    </button>
                </form>
                {successMessage && (
                    <p className="text-green-500 text-sm text-center mt-2 animate-pulse">
                        {successMessage}
                    </p>
                )}
            </div>
        </div>
    );
}

export default ContactMe;
