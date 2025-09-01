import React from 'react';

export const Principles: React.FC = () => {
  const features = [
    {
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/b5a569c1f309af403f090d1931713e1ed58b0d8e?placeholderIfAbsent=true",
      icon: `<svg width="55" height="55" viewBox="0 0 55 55" fill="none" xmlns="http://www.w3.org/2000/svg" class="feature-icon" style="margin: 0; padding: 0; box-sizing: border-box; width: 55px; height: 55px"> <path d="M17.7604 8.02087V4.58337C17.7604 3.64379 16.9812 2.86462 16.0417 2.86462C15.1021 2.86462 14.3229 3.64379 14.3229 4.58337V8.15837C14.8958 8.08962 15.4229 8.02087 16.0417 8.02087H17.7604Z" fill="#312ECB"></path> <path d="M36.0938 8.15837V4.58337C36.0938 3.64379 35.3146 2.86462 34.375 2.86462C33.4354 2.86462 32.6562 3.64379 32.6562 4.58337V8.02087H34.375C34.9938 8.02087 35.5208 8.08962 36.0938 8.15837Z" fill="#312ECB"></path> <path d="M48.7896 34.3063C47.025 32.9084 44.8021 32.0834 42.3958 32.0834C39.9896 32.0834 37.7208 32.9313 35.9562 34.3521C33.5729 36.2313 32.0833 39.1646 32.0833 42.3959C32.0833 44.3209 32.6333 46.1771 33.5729 47.6896C34.3062 48.8813 35.2458 49.9355 36.3687 50.7375C38.0646 51.975 40.1271 52.7084 42.3958 52.7084C45.0083 52.7084 47.3687 51.7459 49.1792 50.1417C49.9812 49.4771 50.6687 48.6521 51.2187 47.7125C52.1583 46.1771 52.7083 44.3209 52.7083 42.3959C52.7083 39.1188 51.1729 36.1855 48.7896 34.3063ZM42.3958 47.3C42.3958 44.5959 40.1958 42.3959 37.4917 42.3959C40.1958 42.3959 42.3958 40.1959 42.3958 37.4917C42.3958 40.1959 44.5958 42.3959 47.3 42.3959C44.5958 42.3959 42.3958 44.5959 42.3958 47.3Z" fill="#312ECB"></path> <path d="M36.0938 8.15837V11.4584C36.0938 12.398 35.3146 13.1771 34.375 13.1771C33.4354 13.1771 32.6563 12.398 32.6563 11.4584V8.02087H17.7604V11.4584C17.7604 12.398 16.9813 13.1771 16.0417 13.1771C15.1021 13.1771 14.3229 12.398 14.3229 11.4584V8.15837C7.5625 8.77712 4.58334 13.1313 4.58334 19.4792V38.9584C4.58334 45.8334 8.02084 50.4167 16.0417 50.4167H25.5063C27.2479 50.4167 28.4167 48.4688 27.9813 46.773C27.6604 45.5355 27.5 44.2521 27.5 42.9688C27.5 38.2021 29.6313 33.8021 33.3208 30.8917C36.0021 28.7146 39.4396 27.5 42.9688 27.5H43.0604C44.5042 27.5 45.8333 26.4459 45.8333 25.0021V19.4792C45.8333 13.1313 42.8542 8.77712 36.0938 8.15837ZM20.625 38.3855H16.0417C15.1021 38.3855 14.3229 37.6063 14.3229 36.6667C14.3229 35.7271 15.1021 34.948 16.0417 34.948H20.625C21.5646 34.948 22.3438 35.7271 22.3438 36.6667C22.3438 37.6063 21.5646 38.3855 20.625 38.3855ZM27.5 26.9271H16.0417C15.1021 26.9271 14.3229 26.148 14.3229 25.2084C14.3229 24.2688 15.1021 23.4896 16.0417 23.4896H27.5C28.4396 23.4896 29.2188 24.2688 29.2188 25.2084C29.2188 26.148 28.4396 26.9271 27.5 26.9271Z" fill="#312ECB"></path> </svg>`,
      title: "Prioritize Trust",
      description: "Shayna is an award-winning ametia construction company with lorem"
    },
    {
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/71452698811e963649f8b62dc31a2a07d4aa0908?placeholderIfAbsent=true",
      icon: `<svg width="56" height="55" viewBox="0 0 56 55" fill="none" xmlns="http://www.w3.org/2000/svg" class="feature-icon" style="margin: 0; padding: 0; box-sizing: border-box; width: 55px; height: 55px"> <path d="M45.3771 13.4063L31.7646 5.54587C29.5417 4.26254 26.7917 4.26254 24.5458 5.54587L10.9563 13.4063C8.73334 14.6896 7.35834 17.073 7.35834 19.6625V35.3375C7.35834 37.9042 8.73334 40.2875 10.9563 41.5938L24.5688 49.4542C26.7917 50.7375 29.5417 50.7375 31.7875 49.4542L45.4 41.5938C47.6229 40.3105 48.9979 37.9271 48.9979 35.3375V19.6625C48.975 17.073 47.6 14.7125 45.3771 13.4063ZM28.1667 16.8209C31.1229 16.8209 33.5063 19.2042 33.5063 22.1605C33.5063 25.1167 31.1229 27.5 28.1667 27.5C25.2104 27.5 22.8271 25.1167 22.8271 22.1605C22.8271 19.2271 25.2104 16.8209 28.1667 16.8209ZM34.3083 38.1792H22.025C20.1688 38.1792 19.0917 36.1167 20.1229 34.5813C21.6813 32.2667 24.7063 30.7084 28.1667 30.7084C31.6271 30.7084 34.6521 32.2667 36.2104 34.5813C37.2417 36.0938 36.1417 38.1792 34.3083 38.1792Z" fill="#312ECB"></path> </svg>`,
      title: "Professional People",
      description: "Shayna is an award-winning ametia construction company with lorem"
    },
    {
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/1e9a3df0e3b09ee5086454bddceee91afd9f7189?placeholderIfAbsent=true",
      icon: `<svg width="56" height="55" viewBox="0 0 56 55" fill="none" xmlns="http://www.w3.org/2000/svg" class="feature-icon" style="margin: 0; padding: 0; box-sizing: border-box; width: 55px; height: 55px"> <path d="M26.275 6.875H11.998C7.43754 6.875 5.14587 9.18958 5.14587 13.7958V50.4167H17.5209V41.8229C17.5209 40.8833 18.3 40.1042 19.2396 40.1042C20.1792 40.1042 20.9584 40.8604 20.9584 41.8229V50.4167H33.1042V13.7958C33.1042 9.18958 30.8355 6.875 26.275 6.875ZM24.9688 29.2188H13.625C12.6855 29.2188 11.9063 28.4396 11.9063 27.5C11.9063 26.5604 12.6855 25.7812 13.625 25.7812H24.9688C25.9084 25.7812 26.6875 26.5604 26.6875 27.5C26.6875 28.4396 25.9084 29.2188 24.9688 29.2188ZM24.9688 20.625H13.625C12.6855 20.625 11.9063 19.8458 11.9063 18.9062C11.9063 17.9667 12.6855 17.1875 13.625 17.1875H24.9688C25.9084 17.1875 26.6875 17.9667 26.6875 18.9062C26.6875 19.8458 25.9084 20.625 24.9688 20.625Z" fill="#312ECB"></path> <path d="M53.0417 48.6979H47.8396V41.8229C50.0167 41.1125 51.598 39.0729 51.598 36.6667V32.0833C51.598 29.0812 49.1459 26.6292 46.1438 26.6292C43.1417 26.6292 40.6896 29.0812 40.6896 32.0833V36.6667C40.6896 39.05 42.248 41.0667 44.3792 41.8V48.6979H2.62506C1.68548 48.6979 0.906311 49.4771 0.906311 50.4167C0.906311 51.3562 1.68548 52.1354 2.62506 52.1354H46.0063C46.0521 52.1354 46.0751 52.1583 46.1209 52.1583C46.1667 52.1583 46.1896 52.1354 46.2355 52.1354H53.0417C53.9813 52.1354 54.7605 51.3562 54.7605 50.4167C54.7605 49.4771 53.9813 48.6979 53.0417 48.6979Z" fill="#312ECB"></path> </svg>`,
      title: "Eco Friendly Concept",
      description: "Shayna is an award-winning ametia construction company with lorem"
    }
  ];

  return (
    <section className="box-border flex flex-col items-start gap-[30px] relative w-[1130px] max-w-[90%] mx-auto my-20 p-0 max-md:w-[95%]">
      <div className="box-border flex justify-between items-center w-full m-0 p-0 max-sm:flex-col max-sm:gap-5 max-sm:items-start">
        <div className="box-border flex flex-col items-start gap-3.5 m-0 p-0">
          <div className="box-border text-[#007AFF] text-sm font-bold gap-2.5 bg-[#F2F8FF] m-0 px-4 py-2 rounded-[50px]">
            OUR PRINCIPLES
          </div>
          <h2 className="box-border text-[#080735] text-4xl font-bold leading-[45px] m-0 p-0 max-sm:text-[28px] max-sm:leading-[35px]">
            We Might Best Choice For Your Company
          </h2>
        </div>
        <button className="box-border text-white text-base font-bold gap-2.5 cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#080735] m-0 px-5 py-3.5 rounded-xl hover:bg-[#1a1a2e]">
          Explore More
        </button>
      </div>
      
      <div className="box-border flex w-full items-start gap-[30px] m-0 p-0 max-md:flex-col">        {features.map((feature, index) => (
          <article key={index} className="box-border flex flex-col items-start gap-[30px] flex-1 border transition-all duration-[0.3s] ease-[ease] m-0 p-0 rounded-[20px] border-solid border-[#E8EAF2] hover:shadow-lg hover:border-[#312ECB]">
            <img
              src={feature.image}
              alt={`${feature.title} feature illustration`}
              className="box-border h-[200px] w-full object-cover m-0 p-0 rounded-[20px_20px_0_0]"
            />
            <div className="box-border flex flex-col items-start gap-5 w-full m-0 pt-0 pb-[30px] px-[30px]">
              <div dangerouslySetInnerHTML={{ __html: feature.icon }} />
              <div className="box-border flex flex-col items-start gap-1 w-full m-0 p-0">
                <h3 className="box-border text-[#080735] text-xl font-bold w-full m-0 p-0">
                  {feature.title}
                </h3>
                <p className="box-border text-[#848FA7] text-base font-normal leading-[30px] w-full m-0 p-0">
                  {feature.description}
                </p>
              </div>
              <a href="#" className="box-border text-[#312ECB] text-base font-semibold cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-[#2a26b8]">
                Learn More
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
