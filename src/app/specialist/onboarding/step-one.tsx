'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type StepOneProps = {
    nextStep: () => void;
    data: {
        oneIdData: {
            fullName: string;
            pinfl: string;
            dateOfBirth: string;
        }
    };
    updateFormData: (data: any) => void;
};

// A simple mock for PINFL display
const formatPinfl = (pinfl: string) => {
    return pinfl.slice(0, 4) + '********' + pinfl.slice(-2);
};


export default function StepOne({ nextStep, data }: StepOneProps) {
    const [phone, setPhone] = useState('');
    const [code, setCode] = useState('');
    const [isCodeSent, setIsCodeSent] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [isVerified, setIsVerified] = useState(false);

    const handleSendCode = async () => {
        // Mock sending SMS
        setIsVerifying(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsVerifying(false);
        setIsCodeSent(true);
    };

    const handleVerifyCode = async () => {
        // Mock code verification
        setIsVerifying(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsVerifying(false);
        if (code === '123456') { // Mock success code
            setIsVerified(true);
        } else {
            alert('Неверный код');
        }
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <div className="flex justify-between items-center mb-2">
                    <Button variant="ghost" size="sm" onClick={() => history.back()}>← Назад</Button>
                    <span className="text-sm font-medium text-muted-foreground">Шаг 1 из 4</span>
                </div>
                <CardTitle>Проверьте ваши данные</CardTitle>
                <CardDescription>Эти данные были получены из OneID. Убедитесь, что они верны, и подтвердите свой номер телефона.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <Alert variant="default" className="bg-green-50 border-green-200">
                     <Check className="h-4 w-4 text-green-600"/>
                    <AlertTitle className="text-green-800">Личность верифицирована</AlertTitle>
                    <AlertDescription className="text-green-700">
                        Данные успешно получены из OneID.
                    </AlertDescription>
                </Alert>

                <div className="space-y-4 rounded-md border p-4">
                    <div>
                        <Label className="text-xs text-muted-foreground">ФИО</Label>
                        <p className="font-semibold">{data.oneIdData.fullName}</p>
                    </div>
                     <div>
                        <Label className="text-xs text-muted-foreground">ПИНФЛ</Label>
                        <p className="font-mono text-sm">{formatPinfl(data.oneIdData.pinfl)}</p>
                    </div>
                     <div>
                        <Label className="text-xs text-muted-foreground">Дата рождения</Label>
                        <p className="font-semibold">{data.oneIdData.dateOfBirth}</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="phone">Номер телефона *</Label>
                    <div className="flex gap-2">
                        <Input 
                            id="phone" 
                            placeholder="+998 90 123 45 67" 
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            disabled={isCodeSent}
                        />
                        <Button onClick={handleSendCode} disabled={isVerifying || isCodeSent || phone.length < 9}>
                            {isVerifying && !isCodeSent && <Loader2 className="animate-spin" />}
                            {isCodeSent ? "Отправлено" : "Отправить код"}
                        </Button>
                    </div>
                </div>

                {isCodeSent && !isVerified && (
                     <div className="space-y-2">
                        <Label htmlFor="code">Код из SMS</Label>
                        <div className="flex gap-2">
                            <Input 
                                id="code" 
                                placeholder="123456" 
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                className="text-center tracking-[0.5em]"
                            />
                            <Button onClick={handleVerifyCode} disabled={isVerifying || code.length !== 6}>
                               {isVerifying && <Loader2 className="animate-spin" />}
                               Подтвердить
                            </Button>
                        </div>
                         <p className="text-xs text-muted-foreground text-center">Не пришел код? <button className="text-primary hover:underline">Отправить повторно (59)</button></p>
                    </div>
                )}
                
                {isVerified && (
                    <Alert variant="default" className="bg-green-50 border-green-200">
                        <Check className="h-4 w-4 text-green-600"/>
                        <AlertTitle className="text-green-800">Телефон подтвержден!</AlertTitle>
                    </Alert>
                )}


            </CardContent>
            <CardFooter>
                <Button className="w-full" onClick={nextStep} disabled={!isVerified}>
                    Продолжить
                </Button>
            </CardFooter>
        </Card>
    );
}
