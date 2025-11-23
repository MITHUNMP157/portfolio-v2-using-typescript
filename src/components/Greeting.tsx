import React from "react";
import { GreetingProps } from "../PropsTypes";

const Greeting: React.FC<GreetingProps> = ({ name, age }) => {
  return <div>Greeting</div>;
};

export default Greeting;
