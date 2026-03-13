
import {render,screen,fireEvent} from "@testing-library/react"
import Form from "../components/Form"

test("shows validation message when input empty",()=>{
  render(<Form/>)
  fireEvent.click(screen.getByText("Submit"))
  expect(screen.getByText("Name is required")).toBeInTheDocument()
})

test("submits successfully when name entered",()=>{
  render(<Form/>)
  fireEvent.change(screen.getByPlaceholderText("Enter name"),{target:{value:"Tony"}})
  fireEvent.click(screen.getByText("Submit"))
  expect(screen.getByText("Form submitted successfully")).toBeInTheDocument()
})
