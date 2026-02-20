import { useContext, useState } from 'react';
import { Formik, Form, Field } from 'formik';
import { Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import * as Yup from "yup";

import '../styles/LotteryForm.css';

import type { Lottery, LotteryRegistration } from '../../types';
import { enterLottery } from '../service/LotteryService';
import { LotterySelectionProvider, useLotteryContext } from '../context/LotteryContext';

interface FormContainerProps {
    onRegistration: (registrations: LotteryRegistration[]) => void;
}

interface FormProps {
    isLoading: boolean;
    onSubmit: (name: string) => void;
}

const RegistrationSchema = Yup.object().shape({
    registrantName: Yup.string()
        .required('name is required'),
});

function FormikForm ({onSubmit, isLoading}: FormProps) {
    const getInputContainerClass = (hasError: boolean) => {
        return `LotteryForm__InputContainer${hasError ? " LotteryForm__InputContainer--Error" : ""}`;
    };

    return (
        <Formik
            initialValues={{
                registrantName: "",
            }}            
            validationSchema={RegistrationSchema}
            onSubmit={values => {
                console.log("Formik form values:", values);
                onSubmit(values.registrantName);
            }}
        >
            {({ errors, touched }) => (
            <Form id="registrationForm">
                 <div className={getInputContainerClass(errors.registrantName ? true : false)}>
                    <Field name="registrantName" placeholder=""
                    id="registrantName" className="LotteryForm__Input" />
                    <label htmlFor="registrantName" className="LotteryForm__Label LotteryForm__Label--Floating">
                        Enter your name
                    </label>
                    {errors.registrantName && touched.registrantName ? (
                        <sub className="LotteryForm__ErrorDescription">{errors.registrantName}</sub>
                    ) : null}
                </div>                
                <Button
                    loading={isLoading}
                    loadingPosition="start"
                    variant="outlined"
                    className="LotteryForm__SubmitButton"
                    type="submit"
                    disabled={(errors.registrantName) ? true : false}
                >
                    Register
                </Button>
            </Form>
            )}
        </Formik>
    )
}

function RegistrationForm ({ onRegistration}: FormContainerProps) {
    const lotteryContext = useLotteryContext();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const OnFormSubmit = async (registrantName: string) => {
        setIsLoading(true);

        console.log("Form submitted with values: ", registrantName);

        try {            
            // Send all registration requests at once and await for all responses
            const registrations = await Promise.all(
                [...lotteryContext.selectedIds].map(async (lotteryId): Promise<LotteryRegistration> => {
                    const { data, error } = await enterLottery(lotteryId, registrantName);
                    return {
                        lotteryId,
                        registrantName,
                        registrationSuccessful: data?.status === 'Success',
                    };
                })
            );
            lotteryContext.clearSelection();
            onRegistration(registrations);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="LotteryForm">
            <h2 className="LotteryForm__Title">Register for a lottery</h2>
            <FormikForm onSubmit={OnFormSubmit} isLoading={isLoading} />
        </div>
    )
}

export default RegistrationForm;