# ABU RAIYAN — Fashion & Lifestyle (Starter e-commerce)

এই প্যাকেজে আছে:
- Responsive storefront (mobile + desktop)
- Men / Women / Kids / Accessories category filters
- Product search and shopping cart
- Cash on Delivery checkout form
- Supabase database connection template
- Admin login, add/delete products, view/update orders
- SQL schema for the free Supabase database

## গুরুত্বপূর্ণ কথা
এটি একটি deploy-ready starter project। ZIP তৈরি করলেই public website বা admin account স্বয়ংক্রিয়ভাবে তৈরি হয় না। অনলাইনে চালু করতে আপনার নিজের free hosting ও Supabase account-এ একবার সেটআপ/অনুমোদন প্রয়োজন। সেটআপের আগে checkout demo mode-এ থাকবে এবং customer order online database-এ জমা হবে না।

## ১) Free database তৈরি
1. https://supabase.com এ গিয়ে free account খুলুন।
2. New project তৈরি করুন।
3. Project-এর SQL Editor খুলুন।
4. এই ZIP-এর `supabase-schema.sql` ফাইলের সব SQL কপি করে Run করুন।
5. Project Settings → API থেকে Project URL এবং `anon` / publishable public key কপি করুন।
6. `config.js` ফাইলে `supabaseUrl` ও `supabaseAnonKey`-এ বসান। `service_role` key কখনোই এখানে দেবেন না।

## ২) Admin account তৈরি
1. Supabase Dashboard → Authentication → Users খুলুন।
2. Add user দিয়ে নিজের ইমেইল ও শক্তিশালী পাসওয়ার্ড দিয়ে admin user তৈরি করুন।
3. Email confirmation চাইলে dashboard থেকে user confirm করুন।
4. ওয়েবসাইটের ⚙ বোতাম থেকে ওই email/password দিয়ে login করুন।

এই starter-এর admin policies authenticated user-কে product/order management অনুমতি দেয়। তাই এই Supabase project-এ অন্য কাউকে Auth user হিসেবে যোগ করবেন না।

## ৩) Free hosting-এ প্রকাশ
Netlify Drop ব্যবহার করতে পারেন:
1. https://app.netlify.com/drop খুলুন।
2. ZIP extract করে `abu_raiyan_website` ফোল্ডারের ভেতরের সব ফাইল/ফোল্ডার একসঙ্গে Drop-এ দিন (ZIP ফাইলটি সরাসরি নয়)।
3. Netlify একটি free `*.netlify.app` address দেবে।
4. সেই লিংক আপনার ওয়েবসাইটের public link হবে।

বিকল্প: GitHub Pages ব্যবহার করা যায়, তবে Netlify Drop নতুনদের জন্য সহজ।

## ৪) পণ্য যোগ করা
প্রথমে Admin login করুন → Product form পূরণ করুন → product image-এর জন্য public image URL দিন → Add Product চাপুন। পণ্যগুলো database-এ থাকবে এবং সব visitor দেখতে পাবে।

## ৫) অর্ডার
ক্রেতা পণ্য কার্টে যোগ করে নাম, ফোন, ঠিকানা দিয়ে COD order জমা দেবে। Admin panel-এ order দেখা যাবে। এখনকার starter-এ shipping charge, courier API, SMS notification, invoice, stock/size/color variants, return workflow এবং payment gateway সংযুক্ত নেই; এগুলো পরের ধাপে যোগ করতে হবে।

## নিরাপত্তা ও বাস্তব সীমাবদ্ধতা
- `config.js`-এ শুধু Supabase public anon/publishable key থাকবে। Secret/service-role key কখনো browser code-এ দেবেন না।
- SQL policy এই প্রাথমিক starter-এর জন্য। ব্যবসায়িকভাবে চালুর আগে order spam protection, stricter admin authorization, privacy policy, terms, return policy, backup এবং security review যোগ করা উচিত।
- এই ZIP নিজে থেকে কোনো account, domain, hosting, payment gateway বা courier service খুলে দেয় না।
- ছবি যোগ করতে direct public HTTPS image URL ব্যবহার করুন। Supabase Storage upload integration এই starter-এ নেই।
