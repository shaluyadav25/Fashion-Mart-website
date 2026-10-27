import BecomeABuyer from "./BecomeAbuyer"
import BecomeASeller from "./BecomeAseller"


const BecomeSellerBuyer = () => {
  return (
 <>
 <div className="flex flex-col lg:flex-row mr-5  gap-5 lg:m-10">
<BecomeASeller/>
<BecomeABuyer/>
 </div>
    </>
  )
}

export default BecomeSellerBuyer