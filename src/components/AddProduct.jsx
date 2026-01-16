import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import Button from "./UI/Button";

const AddProduct = () => {
  const [isVisible, setIsVisible] = useState(false);

  const handleIsVisibleForm = () => setIsVisible((prev) => !prev);

  return (
    <>
      {!isVisible && (
        <Button variant={"purple"} onClick={handleIsVisibleForm}>
          Добавить расходы
        </Button>
      )}

      {isVisible && <ExpenseForm onClose={handleIsVisibleForm} />}
    </>
  );
};

export default AddProduct;
