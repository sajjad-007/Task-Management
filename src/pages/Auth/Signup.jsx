import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CloudUpload } from 'lucide-react';
const Signup = () => {
  return (
    <div>
      <form onClick={e => e.preventDefault()}>
        <Card className="w-full max-w-md mx-auto mt-10 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-center">
              <Label htmlFor="image">
                <Avatar className="h-14 w-14">
                  {/* {imgPreview ? (
                    <AvatarImage
                      src={imgPreview}
                      alt="Preview"
                      className="h-full w-full object-cover cursor-pointer"
                    />
                  ) : (
                  )} */}
                    <>
                      <AvatarFallback className="cursor-pointer h-full w-full">
                        <CloudUpload />
                      </AvatarFallback>
                    </>
                </Avatar>
              </Label>
              <Input
                id="image"
                type="file"
                accept="image/*" //Only allow files that match the image MIME types (like .png, .jpg, .jpeg, .gif, .webp, etc.) to be selected in the file picker.
                className="hidden cursor-pointer"
                // {...register('image', { required: 'Image is required' })}
                // onChange={handleUploadImage}
              />
            </div>

            {/* {errors.image ? (
              <p className="text-destructive text-sm">{errors.image.message}</p>
            ) : (
            )} */}
            <CardDescription>Upload image</CardDescription>
          </CardHeader>

          <CardContent className="grid gap-6">
            {/* Full Name */}
            <div className="grid gap-3">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Jon Doe"
                // {...register('fullName', {
                //   required: 'Full name is required',
                //   minLength: { value: 2, message: 'Minimum 2 characters' },
                //   maxLength: { value: 20, message: 'Maximum 20 characters' },
                // })}
              />
              {/* {errors.fullName && (
                <p className="text-destructive text-sm">
                  {errors.fullName.message}
                </p>
              )} */}
            </div>

            {/* Email */}
            <div className="grid gap-3">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="youremail@gmail.com"
                // {...register('email', {
                //   required: 'Email is required',
                //   pattern: {
                //     value: /^\S+@\S+$/i,
                //     message: 'Enter a valid email',
                //   },
                // })}
              />
              {/* {errors.email && (
                <p className="text-destructive text-sm">
                  {errors.email.message}
                </p>
              )} */}
            </div>

            {/* Phone Number */}
            <div className="grid gap-3 relative">
              <Label htmlFor="phoneNumber">Phone Number</Label>

              <Input
                id="phoneNumber"
                type="text"
                placeholder="Enter your number"
                className="pl-16" // enough space for +880 + border
                // {...register('phoneNumber', {
                //   required: 'Phone number is required',
                //   pattern: {
                //     value: /^\d{10}$/,
                //     message: 'Enter a valid phone number (10 digits)',
                //   },
                // })}
              />
              <span className="absolute left-2 top-9 text-sm font-semibold text-gray-600 border-r-2 pr-2">
                +880
              </span>

              {/* {errors.phoneNumber && (
                <p className="text-destructive text-sm">
                  {errors.phoneNumber.message}
                </p>
              )} */}
            </div>

            {/* Password */}
            <div className="grid gap-3">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                // {...register('password', {
                //   required: 'Password is required',
                //   minLength: {
                //     value: 5,
                //     message: 'Password must be at least 5 characters',
                //   },
                // })}
              />
              {/* {errors.password && (
                <p className="text-destructive text-sm">
                  {errors.password.message}
                </p>
              )} */}
            </div>

            {/* Account Verification Method */}
            <div className="grid gap-3">
              <Label>Account Verification Method</Label>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <Input
                    id="verificationEmail"
                    type="radio"
                    value="email"
                    className="h-5 w-5"
                    // {...register('verificationMethod', {
                    //   required: 'Select a verification method',
                    // })}
                  />
                  <Label htmlFor="verificationEmail">Email</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    id="verificationPhone"
                    type="radio"
                    value="phoneNumber"
                    className="h-5 w-5"
                    // {...register('verificationMethod', {
                    //   required: 'Select a verification method',
                    // })}
                  />
                  <Label htmlFor="verificationPhone">Phone Number</Label>
                </div>
              </div>
              {/* {errors.verificationMethod && (
                <p className="text-destructive text-sm">
                  {errors.verificationMethod.message}
                </p>
              )} */}
            </div>
          </CardContent>

          <CardFooter>
            {/* {isLoading ? (
              <Button className="w-full text-[15px] " disabled>
                <Loader2Icon className="animate-spin" />
                Please wait..
              </Button>
            ) : (
              <Button
                type="submit"
                className="w-full text-[15px] cursor-pointer"
              >
                Sign Up
              </Button>
            )} */}
            <Button type="submit" className="w-full text-[15px] cursor-pointer">
              Sign Up
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
};

export default Signup;
