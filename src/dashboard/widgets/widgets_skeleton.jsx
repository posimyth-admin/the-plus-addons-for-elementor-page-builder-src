const Tpae_widget_Skeleton = () => {

    var w_array = Array.from({ length: 25 })

    return (
        <div className='theplus-widgets-inner-main tpae-main-container'>
            <div className='tpae-widget-categories tpae-skeleton'>
                <div className='tpae-cat-strip-cov-main'>
                    <div className='tpae-cate-btns-cover'></div>
                    <div className='theplus-right-search-and-btn-group'>
                        <div className='theplus-widget-search-box-cover'>
                        </div>
                        <div className='theplus-scan-unused-btn-cover'>
                        </div>
                    </div>
                </div>
                <div className='tpae-cat-strip-cov-main theplus-second-strip'>
                    <div className='tpae-cate-btns-cover'>
                    </div>
                </div>
            </div>
            <div className='tpae-catwise-wid-manage-cov'>
                <div className='tpae-wid-box-cover'>
                    {w_array.map((data, index) => {
                        return (
                            <div className='tpae-part-wid-mng-box tpae-skeleton' key={index}>
                                <div className='tpae-wid-in-left'>
                                    <div className='tpae-wid-name'></div>
                                </div>
                                <div className='theplus-widget-inner-toggle'>
                                    <label className="tpae-wid-tgl-btn-cover"></label>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default Tpae_widget_Skeleton;  