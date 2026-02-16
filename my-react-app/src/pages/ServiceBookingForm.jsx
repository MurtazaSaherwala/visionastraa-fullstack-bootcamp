import { useState } from "react";


  // const [fullName, setFullName] = useState("");
  // const [vin, setVin] = useState("");
  // const [serviceType, setServiceType] = useState("");
  // const [date, setDate] = useState("");
  // const [comments, setComments] = useState("");

function ServiceBookingForm() {
  const initalData = {
    fullName : "",
    vin : "",
    serviceType : "",
    date : "",
    comments : ""
  };
  
  const [formData, setFormData] = useState(initalData);
  const [ errors, setErrors ] = useState({})
  const [success, setSuccess] = useState("")

  const handleChange = (e) => {
    const { name, value }  = e.target;
    setFormData((prev) => ({
      ...prev,
      [name] : name === "vin" ? value.toUpperCase() : value,
    }));

   if (errors[name]) {
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
  }


    if (success) {
      setSuccess("")
    }
  };

  const validate = () => {
    const newErrors = {}

    if(!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    
    const vinPattern = /^[A-Z0-9]{17}$/;
    if(!formData.vin.trim()) {
      newErrors.vin = "Vehicle VIN is required";
    } else if (!vinPattern.test(formData.vin)){
      newErrors.vin = "Vin Must be exactly 17 letters or numbers";
    } 
  
     if(!formData.serviceType) {
      newErrors.serviceType = "Please select a service type";
    }

    const today = new Date();
    today.setHours(0,0,0,0);

    const selectedDate = new Date(formData.date);

     if(!formData.date) {
      newErrors.date = "Please choose a service date";
    }else if (selectedDate < today){
      newErrors.date = "Service date Cannot be in the past"
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const validateErrors = validate();

    if (Object.keys(validateErrors).length>0) {
      setErrors(validateErrors)
      setSuccess("")
      return;
    }

    console.log("Submitted ", formData);
    setErrors({});
    setSuccess("Sevice Booking Submitted Successfully!")

    setFormData(initalData);
  };

  const isValid = Object.keys(errors).length === 0;

  return (
    <form onSubmit={handleSubmit} className="serviceForm">
      <h2>Book a Service</h2>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
      />
      {errors.fullName && <p>{errors.fullName}</p>}

      <input
        type="text"
        name="vin"
        placeholder="Vehicle VIN"
        value={formData.vin}
        onChange={handleChange}
      />
      {errors.vin && <p>{errors.vin}</p>}

      <select
        name="serviceType"
        value={formData.serviceType}
        onChange={handleChange}
      >
        <option value="">Select Service</option>
        <option value="oil">Oil Change</option>
        <option value="engine">Engine Repair</option>
        <option value="tire">Tire Replacement</option>
      </select>
      {errors.serviceType && <p>{errors.serviceType}</p>}

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
      />
      {errors.date && <p>{errors.date}</p>}

      <textarea
        name="comments"
        placeholder="Additional Comments"
        value={formData.comments}
        onChange={handleChange}
      />

      <button type="submit" disabled={!isValid}>Submit</button>
      {success && (
        <p>{success}</p>
      )}
    </form>
  );
}

export default ServiceBookingForm;
