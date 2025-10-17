import PrimaryButton from '../../components/PrimaryButton'
import TableCell from '../../components/TableCell'
import TextBox from '../../components/TextBox'
import React from 'react'
import { toast } from 'react-toastify'
import InputError from '../../components/InputError'
import { useForm } from 'react-hook-form'
import axios from 'axios'

export default function WinnerRow({ item, index, contest, giftCardBrands }) {

    const { trigger, register, setValue, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            title: '',
            amount: item.prize?.amount || '',
            code: item.prize?.code || '',
            type: 'Prize',
            contest_id: item.contest,
            gift_card_brand_id: item.prize?.gift_card_brand || '',
            user_id: item.user._id
        }
    })




    async function onSubmit(data) {
        try {

            const response = await axios.post(import.meta.env.VITE_BASE_URL + '/admin/gift-cards', data)
            const jsonRes = response.data
            if (jsonRes.success) {
                toast.success('Gift Card created successfully')
            }
        } catch (error) {

        }

    }


    return (
        <tr>
            <TableCell>{index + 1}</TableCell>
            <TableCell className="w-36">
                <div className="flex gap-4">
                    <img src={item.image} className="w-12 h-24 rounded" />
                    <div>
                        <h4 className="font-semibold">{item.desc}</h4>
                    </div>
                </div>
            </TableCell>

            <TableCell className="w-12">
                {item.user?.name} - {item.user?.username} <br />
                {item.user?.phone}
            </TableCell>
            <TableCell>{item.votesCount}</TableCell>
            <TableCell className="w-56">
                <div>
                    <TextBox
                        readOnly={item.prize != null}
                        {...register('code')}
                        placeholder="Code"
                    />
                    <InputError message={errors.code} />
                </div>
            </TableCell>

            <TableCell>
                <TextBox
                    readOnly={item.prize != null}
                    {...register('amount')}
                    onChange={(e) => {
                        console.log(e.target.value)
                        setValue('title', 'Gift Card Worth Rs' + e.target.value)
                    }}
                    placeholder="Amount"
                />
                <InputError message={errors.amount} />
            </TableCell>

            <TableCell>
                <select
                    readOnly={item.prize != null}
                    {...register('gift_card_brand_id')}
                    className="w-full border p-2 rounded"
                >
                    <option value="">Select Brand</option>
                    {giftCardBrands.map((brand) => (
                        <option key={brand._id} value={brand._id}>
                            {brand.title}
                        </option>
                    ))}
                </select>
                <InputError message={errors.gift_card_brand_id} />
            </TableCell>

            <TableCell>
                {item.prize != null ? (
                    <button
                        className='btn btn-primary'
                        disabled={isSubmitting} onClick={() => { }}>
                        PAID
                    </button>
                ) : (
                    // Instead of wrapping a form in a table row (which is invalid HTML),
                    // we use handleSubmit on the button click.
                    <button
                        type="button"
                        className='btn btn-primary'
                        disabled={isSubmitting}
                        onClick={handleSubmit(onSubmit)}
                    >
                        Create
                    </button>
                )}
            </TableCell>
        </tr>
    )
}
