import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const initialValues = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  favoriteSport: "",
  favoriteTeam: "",
  favoriteIcon: "",
};

export default function RegistrationForm() {
  const [values, setValues] = useState(initialValues);
  const [step, setStep] = useState(0);
  const [error, setError] = useState(null);
  const [isReadOnly, setIsReadOnly] = useState(false);

  const fields = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      placeholder: "Enter your full name",
      validate: (v) => (v.trim().length >= 3 ? null : "Minimum 3 characters"),
    },
    {
      label: "Phone (10 digits)",
      name: "phone",
      type: "tel",
      placeholder: "Enter Phone Number",
      validate: (v) =>
        /^\d{10}$/.test(v) ? null : "Phone Number Must be 10 digits",
    },
    {
      label: "Email",
      name: "email",
      type: "email",
      placeholder: "Enter your email",
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
          ? null
          : "Enter valid email address",
    },
    {
      label: "City",
      name: "city",
      type: "text",
      placeholder: "Enter Your city",
      validate: (v) =>
        v.trim().length >= 3 ? null : "Enter Minimum 3 characters",
    },
    {
      label: "Favorite Sport",
      name: "favoriteSport",
      type: "text",
      placeholder: "Enter Favorite Sport",
      validate: (v) => (v.trim() ? null : "Enter favorite sport"),
    },
    {
      label: "Favorite Team",
      name: "favoriteTeam",
      type: "text",
      placeholder: "Enter Favorite Team",
      validate: (v) => (v.trim() ? null : "Enter Favorite Team"),
    },
    {
      label: "Favorite Sports Icon (image)",
      name: "favoriteIcon",
      type: "file",
      placeholder: "",
      validate: (v) => (v ? null : "Please Select an image"),
    },
  ];

  const currentField = fields[step];

  const handleChange = (e) => {
    if (isReadOnly) return;
    if (currentField.type === "file") {
      const file = e.target.files[0];
      const url = file ? URL.createObjectURL(file) : "";
      setValues({ ...values, [currentField.name]: url });
      return;
    }
    if (currentField.name === "phone") {
      const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
      setValues({ ...values, phone: digitsOnly });
      return;
    }
    setValues({ ...values, [currentField.name]: e.target.value });
  };

  const handleNext = () => {
    if (isReadOnly) return;

    const msg = currentField.validate(values[currentField.name]);
    if (msg) {
      setError(msg);
      setShakeKey((prev) => prev + 1);
      setValues({
        ...values,
        [currentField.name]: currentField.type === "file" ? "" : "",
      });
      return;
    }

    setError(null);
    if (step < fields.length - 1) {
      setStep(step + 1);
    } else {
      setIsReadOnly(true);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && currentField.type !== "file") {
      e.preventDefault();
      handleNext();
    }
  };

  const handleEdit = () => {
    setIsReadOnly(false);
    setStep(0);
  };

  const handleSave = () => {
    console.log("Saved data", values);
    setIsReadOnly(true);
  };
  const [shakeKey, setShakeKey] = useState(0);
  const shakeVariant = {
    shake: {
      x: [0, -8, 8, -8, 8, 0],
      transition: { duration: 0.4 },
    },
  };
  const slideVariant = {
    initial: { y: 40, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -40, opacity: 0 },
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-300">
      <div className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg space-y-4">
        {!isReadOnly && (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentField.name}-${shakeKey}`}
                variants={error ? shakeVariant : slideVariant}
                initial="initial"
                animate={error ? "shake" : "animate"}
                exit="exit"
                className="space-y-2"
              >
                <label className="block text-sm font-medium text-gray-700">
                  {currentField.label}
                </label>

                {currentField.type !== "file" ? (
                  <input
                    type={currentField.type}
                    inputMode={
                      currentField.name === "phone" ? "numeric" : undefined
                    }
                    pattern={currentField.name === "phone" ? "\\d*" : undefined}
                    maxLength={currentField.name === "phone" ? 10 : undefined}
                    placeholder={currentField.placeholder}
                    value={values[currentField.name]}
                    onChange={handleChange}
                    onKeyDown={handleKeyPress}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                )}

                {error && <p className="text-sm text-red-600">{error}</p>}
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-end">
              <motion.button
                onClick={handleNext}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="mt-2 px-4 py-2 cursor-pointer bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {step === fields.length - 1 ? "Finish" : "Next"}
              </motion.button>
            </div>
          </>
        )}

        {isReadOnly && (
          <div className="space-y-4">
            {fields.map((f) => (
              <div key={f.name} className="flex flex-col">
                <span className="text-xs uppercase text-gray-500">
                  {f.label}
                </span>
                <span className="text-lg font-semibold text-gray-800">
                  {f.name === "favoriteIcon" && values[f.name] ? (
                    <img
                      src={values[f.name]}
                      alt="Favorite Icon"
                      className="w-16 h-16 object-cover rounded-full border"
                    />
                  ) : (
                    values[f.name] || "-"
                  )}
                </span>
              </div>
            ))}

            <div className="flex justify-end space-x-3 pt-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEdit}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
              >
                Edit
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Save
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
