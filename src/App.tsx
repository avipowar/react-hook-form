import { useForm } from "react-hook-form";
import "./index.css";

type FormData = {
  name: string;
  email: string;
};

function App() {
  const { register, handleSubmit } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data.email);
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <h1>React Hook Form</h1>

        <input type="text" placeholder="Enter Name" {...register("name")} />

        <input type="email" placeholder="Enter Email" {...register("email")} />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
