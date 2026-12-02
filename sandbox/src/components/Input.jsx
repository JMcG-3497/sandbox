/*
import { styled } from 'styled-components';

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ $invalid }) => ($invalid ? '#f87171' : '#6b7280')};
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  line-height: 1.5;
  background-color: ${({ $invalid }) => ($invalid ? '#fed2d2' : '#d1d5db')};
  color: ${({ $invalid }) => ($invalid ? '#ef4444' : '#374151')};
  border: 1px solid ${({ $invalid }) => ($invalid ? '#f73f3f' : 'transparent')};
  border-radius: 0.25rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
`;
*/

export default function CustomInput({ label, invalid, ...props }) {
  let labelClasses = block mb-2 text-xs font-bold uppercase tracking-wide text-gray-500;
  let inputClasses = w-full p-3 leading-normal bg-gray-200 text-gray-700 border border-gray-300 rounded shadow-sm;
  if (invalid) {
    labelClasses += ' text-red-400';
    inputClasses += ' border-red-300 bg-red-100 text-red-500';
  }
  else {
    labelClasses += ' text-stone-400';
    inputClasses += ' border-stone-300 bg-gray-200 text-gray-700';
  }
  return (
    <p>
      <Label className={labelClasses}>{label}</Label>
      <Input className={inputClasses} {...props} />
    </p>
  );
}
