"use html";
"use client";

import React, { useState } from "react";
import { useAppSelector, useAppDispatch } from "../store";
import { clearGrid } from "../store/designSlice";
import { PaymentMethod, OrderFormValues } from "@/types/tile";
import { InputField } from "../components/ui/InputField";
import { PaymentSelector } from "./checkout/PaymentSelector";
import { Modal } from "../components/ui/Modal";

interface FormFieldConfig {
  name: keyof OrderFormValues;
  label: string;
  type: string;
  className?: string;
}

const FORM_FIELDS: FormFieldConfig[] = [
  {
    name: "customerName",
    label: "Customer Name *",
    type: "text",
    className: "col-span-2",
  },
  { name: "phone", label: "Phone *", type: "text", className: "col-span-1" },
  { name: "email", label: "Email *", type: "text", className: "col-span-1" },
  {
    name: "shippingAddress",
    label: "Shipping Address *",
    type: "text",
    className: "col-span-2",
  },
];

const initialFormState: OrderFormValues = {
  customerName: "",
  phone: "",
  email: "",
  shippingAddress: "",
  projectNotes: "",
  paymentMethod: "credit_card",
};

export default function CheckoutSection() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0,
  );
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const grandTotal = subtotal + shipping;

  const [form, setForm] = useState<OrderFormValues>(initialFormState);
  const [errors, setErrors] = useState<
    Partial<Record<keyof OrderFormValues, string>>
  >({});

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({ title: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof OrderFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handlePaymentMethodChange = (method: PaymentMethod) => {
    setForm((prev) => ({ ...prev, paymentMethod: method }));
  };

  const handleResetForm = () => {
    setForm(initialFormState);
    setErrors({});
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof OrderFormValues, string>> = {};

    if (!form.customerName.trim()) newErrors.customerName = "Name is required";
    if (!form.shippingAddress.trim())
      newErrors.shippingAddress = "Shipping address is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.phone.trim()) newErrors.phone = "Phone is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setModalConfig({
        title: "Empty Cart",
        message:
          "Your shopping cart is empty. Please select and add tile collections before trying to checkout.",
      });
      setIsModalOpen(true);
      return;
    }

    if (!validateForm()) return;

    setModalConfig({
      title: "Order Successful",
      message: `Thank you, ${form.customerName}! Your order has been simulated successfully. Grand Total: $${grandTotal.toFixed(2)}. Detailed JSON payload was logged into the browser console.`,
    });
    setIsModalOpen(true);

    dispatch(clearGrid());
    handleResetForm();
  };

  return (
    <>
      <section className="bg-clay border-3 border-graphite p-4 rounded-sm flex flex-col justify-between h-full">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-between h-full grow gap-4"
        >
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider border-b-3 border-graphite pb-2 mb-3">
              Order Summary
            </h2>

            <div className="grid grid-cols-2 gap-2">
              {FORM_FIELDS.map((field) => (
                <div key={field.name} className={field.className}>
                  <InputField
                    label={field.label}
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    error={errors[field.name]}
                  />
                </div>
              ))}

              <div className="col-span-2">
                <label className="block mb-0.5 text-graphite/80 text-[10px] font-bold uppercase">
                  Project Notes (Optional)
                </label>
                <textarea
                  name="projectNotes"
                  rows={2}
                  value={form.projectNotes}
                  onChange={handleChange}
                  className="w-full bg-sand border-3 border-graphite p-1 focus:outline-none resize-none text-xs font-bold uppercase"
                />
              </div>
            </div>
          </div>

          <PaymentSelector
            currentMethod={form.paymentMethod}
            onMethodChange={handlePaymentMethodChange}
          />

          <button
            type="submit"
            className="w-full bg-denim cursor-pointer hover:bg-denim/90 text-white font-bold uppercase py-2.5 border-3 border-graphite tracking-wider transition-colors shadow-[2px_2px_0px_#2C3539] active:translate-y-0.5 active:shadow-none text-xs"
          >
            Place Secure Order
          </button>
        </form>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalConfig.title}
      >
        <p>{modalConfig.message}</p>
      </Modal>
    </>
  );
}
