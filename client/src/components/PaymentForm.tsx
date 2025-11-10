import { SubmitHandler, useForm } from "react-hook-form";
import { PaymentFormInputs, paymentFormSchema } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ShoppingCartIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const PaymentForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormInputs>({
    resolver: zodResolver(paymentFormSchema),
  });

  const router = useRouter();

  const handlePaymentForm: SubmitHandler<PaymentFormInputs> = (data) => {
    
  };

  return (
    <form
      className="flex flex-col gap-4 "
      onSubmit={handleSubmit(handlePaymentForm)}
    >
      {/* Card Holder Name  */}
      <div className="flex flex-col gap-1">
        <label htmlFor="cardHolder" className="text-xs text-gray-500 font-medium">
          Name on card
        </label>
        <input
          type="text"
          id="cardHolder"
          className="border-b border-gray-200  outline-none py-2 text-sm"
          placeholder="enter your card name here"
          {...register("cardHolder")}
        />
        {errors.cardHolder && (
          <p className="text-xs text-red-500">{errors.cardHolder.message}</p>
        )}
      </div>

      {/* Card Number*/}
     <div className="flex flex-col gap-1">
        <label htmlFor="cardNumber" className="text-xs text-gray-500 font-medium">
          Card Number
        </label>
        <input
          type="text"
          id="cardNumber"
          className="border-b border-gray-200  outline-none py-2 text-sm"
          placeholder="enter your card number here"
          {...register("cardNumber")}
        />
        {errors.cardNumber && (
          <p className="text-xs text-red-500">{errors.cardNumber.message}</p>
        )}
      </div>

      {/* Expiration Date */}
      <div className="flex flex-col gap-1">
        <label htmlFor="expiration Date" className="text-xs text-gray-500 font-medium">
          Expiration Date
        </label>
        <input
          type="text"
          id="expirationDate"
          className="border-b border-gray-200  outline-none py-2 text-sm"
          placeholder="enter your card expiry number"
          {...register("expirationDate")}
        />
        {errors.expirationDate && (
          <p className="text-xs text-red-500">{errors.expirationDate.message}</p>
        )}
      </div>

      {/* Cvv */}
      <div className="flex flex-col gap-1">
        <label htmlFor="cvv" className="text-xs text-gray-500 font-medium">
          cvv
        </label>
        <input
          type="text"
          id="name"
          className="border-b border-gray-200  outline-none py-2 text-sm"
          placeholder="enter your cvv number"
          {...register("cvv")}
        />
        {errors.cvv && (
          <p className="text-xs text-red-500">{errors.cvv.message}</p>
        )}
      </div>

      <div className="flex items-center gap-2 mt-4">
        <Image src="/klarna.png" alt="klarna" width={50} height={50} className="rounded-md" />
        <Image src="/cards.png" alt="cards" width={50} height={50} className="rounded-md" />
        <Image src="/stripe.png" alt="stripe" width={50} height={50} className="rounded-md" />
      </div>


      {/* Button */}
      <button
        type="submit"
        className="group w-full bg-gray-800 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2 hover:bg-gray-900 transition-all duration-300"
      >
        Checkout{" "}
        <span className=" group-hover:translate-x-1.5 transition-transform duration-300">
          {" "}
          <ShoppingCartIcon className="w-4 h-4" />{" "}
        </span>
      </button>
    </form>
  );
};

export default PaymentForm;
