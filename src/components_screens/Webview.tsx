const WebViewComponent = () => {
  return (
    <div className='w-full h-screen '>
      <iframe
        src="https://teams.igem.org/5813/attributions"
        title="WebView"
        style={{
          width: '100%',
          height: '100vh',
          border: 'none',
     
        }}
      />
    </div>
  );
};

export default WebViewComponent;
