// English | Bangla. Amounts are editable examples in BDT.
export const tools = [
  [
    "cod-return-loss",
    "COD return loss calculator|সিওডি রিটার্নের খরচ",
    "Find out how much failed deliveries cost your store before you spend more on ads.|বিজ্ঞাপনের বাজেট বাড়ানোর আগে জেনে নিন ফেরত আসা পার্সেলে কত খরচ হচ্ছে।",
    [
      ["Returned parcels|ফেরত আসা পার্সেল", 10, "count"],
      ["Outbound fee per parcel|প্রতি পার্সেল পাঠানোর খরচ", 100],
      ["Extra return fee per parcel|প্রতি পার্সেল ফেরতের বাড়তি চার্জ", 50],
      ["Packaging per parcel|প্রতি পার্সেলের প্যাকেজিং", 20],
      ["Average damage per return|প্রতি রিটার্নে গড় ক্ষতি", 0],
    ],
    [
      ["Total return cost|মোট রিটার্ন খরচ", "money"],
      ["Cost per return|প্রতি রিটার্নে খরচ", "money"],
    ],
    "Multiply the number of returns by the sum of the four costs per parcel. Count only damage you cannot recover. A resellable shirt is still inventory. This excludes lost margin and advertising.|প্রতিটি পার্সেলের চারটি খরচ যোগ করে রিটার্নের সংখ্যা দিয়ে গুণ করুন। আবার বিক্রি করা যায় এমন পণ্যের দাম ক্ষতি হিসেবে ধরবেন না। এখানে সম্ভাব্য লাভ আর বিজ্ঞাপনের খরচ ধরা হয়নি।",
    44,
  ],
  [
    "courier-charge",
    "Courier charge calculator|কুরিয়ার চার্জ ক্যালকুলেটর",
    "Estimate the fee and payout for one delivered parcel using your courier agreement. The starting values are examples, not live quotes.|নিজের কুরিয়ারের রেট দিয়ে একটি ডেলিভারির খরচ ও পাওনা দেখুন। শুরুতে দেখানো চার্জগুলো শুধুই উদাহরণ।",
    [
      ["Cash collected including delivery|ডেলিভারিসহ আদায় করা টাকা", 1500],
      ["Base delivery fee|মূল ডেলিভারি চার্জ", 100],
      ["Extra weight fee|অতিরিক্ত ওজনের চার্জ", 20],
      ["COD fee (%)|সিওডি চার্জ (%)", 1, "percent"],
      ["Tax and other fees|কর ও অন্যান্য চার্জ", 0],
    ],
    [
      ["Courier charges|কুরিয়ারের মোট চার্জ", "money"],
      ["Expected payout|সম্ভাব্য পাওনা", "money"],
    ],
    "We apply the COD percentage to all cash collected, then add delivery, weight and other charges. Subtract this total from cash collected. For a fixed COD fee, enter 0% and put the fee under other charges.|মোট আদায়ের ওপর সিওডি শতাংশ হিসাব করে ডেলিভারি, ওজন ও অন্যান্য চার্জ যোগ করা হয়। আদায় থেকে এই খরচ বাদ দিলেই পাওনা। নির্দিষ্ট সিওডি ফি হলে ০% দিয়ে ফি অন্যান্য চার্জে যোগ করুন।",
    45,
  ],
  [
    "facebook-ads-profit",
    "Facebook Ads profit calculator|ফেসবুক বিজ্ঞাপনের লাভের হিসাব",
    "Check what remains from delivered sales after Facebook advertising and parcel costs. Use the same campaign and order period for every amount.|একই ক্যাম্পেইন ও সময়ের ডেলিভারি হওয়া বিক্রি থেকে বিজ্ঞাপনসহ সব খরচ বাদ দিয়ে কত থাকে দেখুন।",
    [
      [
        "Delivered revenue after refunds|রিফান্ড বাদে ডেলিভারি হওয়া বিক্রি",
        60000,
      ],
      ["Cost of delivered goods|ডেলিভারি হওয়া পণ্যের ক্রয়মূল্য", 30000],
      ["Successful delivery and COD fees|সফল ডেলিভারি ও সিওডি ফি", 5000],
      ["Failed delivery costs|ফেরত আসা পার্সেলের খরচ", 2000],
      ["Facebook ad spend|ফেসবুক বিজ্ঞাপন খরচ", 12000],
      ["Other costs|অন্যান্য খরচ", 1000],
    ],
    [
      ["Estimated profit or loss|সম্ভাব্য লাভ বা ক্ষতি", "money"],
      ["Delivered ROAS|ডেলিভারি অনুযায়ী ROAS", "ratio"],
    ],
    "Subtract each cost once from delivered revenue. A negative result means a loss. ROAS divides delivered revenue by ad spend. Include collected shipping in revenue if you enter the full courier fee. Profit only covers the costs entered.|ডেলিভারি হওয়া আয় থেকে প্রতিটি খরচ একবার বাদ দিন। ঋণাত্মক ফল মানে ক্ষতি। আয়কে বিজ্ঞাপন খরচ দিয়ে ভাগ করলে ROAS পাবেন। পুরো কুরিয়ার খরচ দিলে ক্রেতার দেওয়া ডেলিভারি চার্জও আয়ে যোগ করুন।",
    72,
  ],
  [
    "delivery-success",
    "COD delivery success rate|সিওডি ডেলিভারি সফলতার হার",
    "Measure delivery success without treating parcels still on the road as returns.|পথে থাকা পার্সেলকে রিটার্ন না ধরে সফল ডেলিভারির হার দেখুন।",
    [
      ["Delivered parcels|ডেলিভারি হয়েছে", 80, "count"],
      ["Returned parcels|ফেরত এসেছে", 20, "count"],
      ["Still in transit|এখনো পথে আছে", 10, "count"],
    ],
    [
      ["Delivery success|সফল ডেলিভারি", "percent"],
      ["Resolved parcels|নিষ্পত্তি হয়েছে", "count"],
      ["Excluded pending|হিসাবের বাইরে আছে", "count"],
    ],
    "Divide delivered parcels by delivered plus returned parcels, then multiply by 100. Compare couriers using the same dispatch dates. Leave out cancellations before dispatch.|ডেলিভারি ও রিটার্ন যোগ করুন। ডেলিভারি সংখ্যাকে সেই যোগফল দিয়ে ভাগ করে ১০০ দিয়ে গুণ করুন। একই সময়ে পাঠানো পার্সেল তুলনা করুন। পাঠানোর আগেই বাতিল হলে ধরবেন না।",
    73,
  ],
  [
    "break-even-roas",
    "Break-even ROAS calculator|ব্রেক-ইভেন ROAS ক্যালকুলেটর",
    "Find how much delivered revenue each taka of advertising must generate to cover your costs.|খরচ তুলতে বিজ্ঞাপনের প্রতি টাকায় কত টাকার অর্ডার ডেলিভারি হতে হবে দেখুন।",
    [
      ["Delivered revenue|ডেলিভারি হওয়া বিক্রি", 50000],
      ["Cost of goods sold|বিক্রি হওয়া পণ্যের ক্রয়মূল্য", 25000],
      ["Courier and return costs|কুরিয়ার ও রিটার্ন খরচ", 4000],
      ["Other costs excluding ads|বিজ্ঞাপন বাদে অন্যান্য খরচ", 1000],
    ],
    [
      ["Break-even ROAS|খরচ তোলার ROAS", "ratio"],
      ["Margin before advertising|বিজ্ঞাপনের আগে অবশিষ্ট", "money"],
    ],
    "Divide revenue by the amount left after non-ad costs. At ৳50,000 revenue and ৳30,000 in costs, you can spend ৳20,000 on ads before losing money. The threshold is 2.5× at this margin.|বিজ্ঞাপন ছাড়া সব খরচ বাদ দিয়ে যা থাকে তা দিয়ে আয় ভাগ করুন। আয় ৫০,০০০ আর খরচ ৩০,০০০ টাকা হলে বিজ্ঞাপনে ২০,০০০ টাকা পর্যন্ত খরচে লোকসান হবে না। এই হিসাবে ব্রেক-ইভেন ROAS ২.৫×।",
    71,
  ],
];
export const guides = [
  [
    "shopify-cod-form",
    "Shopify COD form for Bangladesh|বাংলাদেশের জন্য Shopify সিওডি ফর্ম",
    "Show buyers the full amount before they confirm a cash on delivery order.|অর্ডার নিশ্চিত করার আগেই ক্রেতাকে ডেলিভারিসহ মোট দাম দেখান।",
    [
      "Choose a pop-up or embedded form and add name, phone, address and district fields.|পপআপ বা এমবেডেড ফর্ম বেছে নিয়ে নাম, ফোন, ঠিকানা ও জেলার ঘর যোগ করুন।",
      "Set the fee for each delivery area. Check that changing the district updates the amount due.|এলাকাভেদে চার্জ দিন। জেলা বদলালে মোট টাকা ঠিকমতো বদলাচ্ছে কি না দেখুন।",
      "Preview the product on a phone. Test a different size and quantity before enabling the button on your live theme.|ফোনে প্রোডাক্ট প্রিভিউ দেখুন। লাইভ থিমে বাটন চালুর আগে অন্য সাইজ ও পরিমাণ দিয়ে পরীক্ষা করুন।",
    ],
    [5, 13, 24, 8],
    1,
    "form",
  ],
  [
    "shopify-fraud-checker",
    "Shopify COD fraud checker|Shopify সিওডি ফ্রড চেকার",
    "Review past deliveries before dispatching an order from Bangladesh.|পার্সেল পাঠানোর আগে ক্রেতার আগের ডেলিভারি যাচাই করুন।",
    [
      "Connect your own supported courier account. A sample check cannot establish a real buyer’s history.|সমর্থিত কুরিয়ারে আপনার নিজের অ্যাকাউন্ট যুক্ত করুন। ডেমোর তথ্য দিয়ে আসল ক্রেতা যাচাই করা যায় না।",
      "Check the phone number and compare delivered and returned counts. One return out of two is less evidence than fifty out of a hundred.|ফোন নম্বর দিয়ে ডেলিভারি আর রিটার্নের সংখ্যা দেখুন। দুইটিতে একটি রিটার্ন আর একশতে পঞ্চাশটির হার সমান হলেও তথ্যের পরিমাণ আলাদা।",
      "If there is no history, call to confirm the address. Missing records alone do not prove fraud.|রেকর্ড না থাকলে ফোনে ঠিকানা মিলিয়ে নিন। রেকর্ড না থাকাই প্রতারণার প্রমাণ নয়।",
    ],
    [55, 56, 61],
    3,
    "risk",
  ],
  ...["Steadfast", "Pathao"].map((name, i) => [
    "shopify-" + name.toLowerCase(),
    name +
      " courier integration for Shopify|Shopify স্টোরে " +
      name +
      " কুরিয়ার সংযোগ",
    "Book " +
      name +
      " parcels from Shopify and match the courier collection amount to each order.|Shopify থেকে " +
      name +
      " পার্সেল বুক করে প্রতিটি অর্ডারের আদায়যোগ্য টাকা মিলিয়ে নিন।",
    [
      "Open Settings → Courier accounts and choose " +
        name +
        ". Use credentials issued for your own account. Never paste them into a public calculator.|Settings → Courier accounts থেকে " +
        name +
        " বেছে নিন। নিজের অ্যাকাউন্টের তথ্য ব্যবহার করুন। উন্মুক্ত ক্যালকুলেটরে গোপন তথ্য দেবেন না।",
      i
        ? "Check the pickup store and match the delivery city, zone and area before booking.|বুকিংয়ের আগে পিকআপ স্টোর এবং ডেলিভারির শহর, জোন ও এলাকা মিলিয়ে নিন।"
        : "Verify the invoice reference, phone number and full address. Check the COD amount after any verified advance.|ইনভয়েস নম্বর, ফোন ও পুরো ঠিকানা দেখুন। যাচাই করা অগ্রিম বাদ দিয়ে সিওডি টাকার অঙ্ক মিলিয়ে নিন।",
      "Select the courier on a confirmed order. After booking, check the tracking reference before retrying a delayed request.|নিশ্চিত অর্ডারে কুরিয়ার বেছে নিন। বুকিংয়ে দেরি হলে আবার চেষ্টা করার আগে ট্র্যাকিং নম্বর দেখুন।",
    ],
    [37, 38 + i, 44, 45],
    1,
    "dashboard",
  ]),
  [
    "shopify-fake-order-blocker",
    "Block repeat fake orders on Shopify|Shopify-তে বারবার ভুয়া অর্ডার বন্ধ করুন",
    "Separate accidental duplicates from repeated abuse before blocking a buyer.|ক্রেতাকে ব্লক করার আগে ভুল করে দুবার অর্ডার হয়েছে কি না দেখুন।",
    [
      "Compare the number, order time and product. Ask whether the buyer intended to order twice.|ফোন নম্বর, অর্ডারের সময় ও পণ্য মিলিয়ে জিজ্ঞেস করুন ক্রেতা দুবার অর্ডার দিতে চেয়েছিলেন কি না।",
      "Use order limits for rapid repeats. For confirmed abuse, add the number to the blocklist with a reason.|অল্প সময়ে বারবার অর্ডার এলে সীমা দিন। অপব্যবহার নিশ্চিত হলে কারণসহ নম্বরটি ব্লকলিস্টে রাখুন।",
      "Review the list regularly. A shared network can include several genuine customers.|তালিকা নিয়মিত দেখুন। একই নেটওয়ার্কে একাধিক আসল ক্রেতাও থাকতে পারেন।",
    ],
    [57, 58, 60],
    0,
    "risk",
  ],
  [
    "shopify-cash-on-delivery",
    "Cash on delivery on Shopify in Bangladesh|বাংলাদেশে Shopify ক্যাশ অন ডেলিভারি",
    "Follow a COD order from the first confirmation call to the courier payout.|প্রথম ফোন থেকে কুরিয়ারের টাকা বুঝে পাওয়া পর্যন্ত সিওডি অর্ডারের হিসাব রাখুন।",
    [
      "Keep your existing checkout or add a COD form. Confirm the size, quantity and delivery fee with the buyer.|আগের চেকআউট রাখুন বা সিওডি ফর্ম যোগ করুন। ক্রেতার সঙ্গে সাইজ, পরিমাণ ও চার্জ মিলিয়ে নিন।",
      "Book a confirmed parcel and keep its tracking number. Separate pending parcels from returns.|নিশ্চিত পার্সেল বুক করে ট্র্যাকিং নম্বর রাখুন। পথে থাকা পার্সেল আর রিটার্ন আলাদা রাখুন।",
      "Match delivered orders against the courier statement. Deduct delivery and return costs before comparing ad campaigns.|ডেলিভারি হওয়া অর্ডার কুরিয়ার স্টেটমেন্টে মিলিয়ে নিন। বিজ্ঞাপন তুলনার আগে ডেলিভারি ও রিটার্নের খরচ বাদ দিন।",
    ],
    [3, 44, 45, 72],
    2,
    "report",
  ],
];
