export function sqlServerConfig(env=process.env){
 const required=key=>{if(!env[key]?.trim())throw Error('Set '+key+' for SQL Server.');return env[key];};
 const bool=(key,fallback)=>{if(env[key]===undefined||env[key]==='')return fallback;if(!['true','false'].includes(env[key]))throw Error(key+' must be true or false.');return env[key]==='true';};
 const production=env.NODE_ENV==='production',encrypt=bool('IFGL_SQL_ENCRYPT',true),trustServerCertificate=bool('IFGL_SQL_TRUST_CERTIFICATE',false);
 if(production&&(!encrypt||trustServerCertificate))throw Error('Production SQL connections require encryption and a trusted server certificate.');
 const instanceName=env.IFGL_SQL_INSTANCE?.trim(),port=Number(env.IFGL_SQL_PORT||1433);if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid IFGL_SQL_PORT.');
 if(instanceName&&env.IFGL_SQL_PORT)throw Error('Set SQL instance name or port, not both.');
 return {server:required('IFGL_SQL_SERVER'),database:required('IFGL_SQL_DATABASE'),user:required('IFGL_SQL_USER'),password:required('IFGL_SQL_PASSWORD'),...(!instanceName?{port}:{}),options:{encrypt,trustServerCertificate,abortTransactionOnError:true,...(instanceName?{instanceName}:{})},pool:{min:0,max:5,idleTimeoutMillis:30000},connectionTimeout:15000,requestTimeout:30000};
}
